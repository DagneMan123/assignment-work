const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const setupDatabase = require('./src/config/migrate'); 

const app = express();

// 1. የ uploads ፎልደርን ማረጋገጥ
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 2. Middleware
// CORS ማስተካከያ - credentials: true መሆኑን እና origin ትክክል መሆኑን አረጋግጥ
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(helmet({
  crossOriginResourcePolicy: false, // ምስሎችን ብሮውዘር እንዳያግድ
}));

app.use(morgan('dev')); // የትኛው API እየተጠራ እንደሆነ ተርሚናል ላይ ያሳያል

// ⚠️ በጣም ወሳኝ፡ እነዚህ ከ Routes በፊት መቅደም አለባቸው
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// የ uploads ፎልደር ስታቲክ ፋይል እንዲሆን ማድረግ
app.use('/uploads', express.static(uploadDir));

// 3. መረጃው በትክክል እየመጣ መሆኑን ለማረጋገጥ (Debugging)
app.use((req, res, next) => {
  if (req.path === '/api/auth/login') {
    console.log('📬 Login Request መጥቷል:', req.body);
  }
  next();
});

// 4. Import routes
const authRoutes = require('./src/routes/auth');
const postRoutes = require('./src/routes/posts');
const categoryRoutes = require('./src/routes/categories');
const tagRoutes = require('./src/routes/tags');
const uploadRoutes = require('./src/routes/upload');
const dashboardRoutes = require('./src/routes/dashboard');

// 5. Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 6. Error handling
app.use((err, req, res, next) => {
  console.error('❌ Error Stack:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;

async function startApp() {
  try {
    console.log('⏳ Database Setup እያደረግን ነው...');
    // ማሳሰቢያ፡ setupDatabase() ውስጥ DROP TABLE የሚል ኮድ ካለ 
    // ሰርቨሩ በበራ ቁጥር ተጠቃሚው ስለሚጠፋ Login Failed ይላል።
    await setupDatabase(); 
    console.log('✅ Database Setup ተጠናቋል!');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`👉 API URL: http://localhost:${PORT}/api`);
    });

  } catch (error) {
    console.error('❌ የሰርቨር ማስጀመር ስህተት:', error.message);
    process.exit(1);
  }
}

startApp();