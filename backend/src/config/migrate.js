const db = require('./database');
const bcrypt = require('bcryptjs');

const createTables = async () => {
  const queries = [
    `CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(50) UNIQUE NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      first_name VARCHAR(50) NOT NULL,
      last_name VARCHAR(50) NOT NULL,
      avatar VARCHAR(255),
      bio TEXT,
      role ENUM('user', 'author', 'admin') DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS categories (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(100) NOT NULL,
      slug VARCHAR(100) UNIQUE NOT NULL,
      description TEXT,
      color VARCHAR(7),
      featured_image VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS tags (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(50) NOT NULL,
      slug VARCHAR(50) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    `CREATE TABLE IF NOT EXISTS posts (
      id INT PRIMARY KEY AUTO_INCREMENT,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      excerpt TEXT,
      content LONGTEXT NOT NULL,
      featured_image VARCHAR(255), -- ምስሉ እዚህ ነው የሚቀመጠው
      author_id INT NOT NULL,
      category_id INT NOT NULL,
      views INT DEFAULT 0,
      likes INT DEFAULT 0,
      read_time INT DEFAULT 5,
      is_published BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS post_tags (
      post_id INT NOT NULL,
      tag_id INT NOT NULL,
      PRIMARY KEY (post_id, tag_id),
      FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
      FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS comments (
      id INT PRIMARY KEY AUTO_INCREMENT,
      content TEXT NOT NULL,
      user_id INT NOT NULL,
      post_id INT NOT NULL,
      parent_id INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
      FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS likes (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL,
      post_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_like (user_id, post_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS bookmarks (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL,
      post_id INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_bookmark (user_id, post_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
    )`
  ];

  try {
    for (let query of queries) {
      await db.query(query);
    }
    console.log('✅ Database tables checked/created successfully');
    
    await insertDefaultData();
  } catch (error) {
    console.error('❌ Error creating tables:', error.message);
    throw error; // ለ server.js ስህተቱን እንዲያውቀው እናስተላልፋለን
  }
};

const insertDefaultData = async () => {
  try {
    // 1. Categories
    const [categories] = await db.query('SELECT COUNT(*) as count FROM categories');
    if (categories[0].count === 0) {
      const defaultCategories = [
        ['React', 'react', 'Everything about React.js', '#61DAFB'],
        ['JavaScript', 'javascript', 'Modern JavaScript tutorials', '#F7DF1E'],
        ['TypeScript', 'typescript', 'Type-safe JavaScript', '#3178C6'],
        ['Web Development', 'web-development', 'Full-stack development', '#3776AB'],
        ['Design', 'design', 'UI/UX Design principles', '#FF6B6B'],
        ['DevOps', 'devops', 'Development operations', '#4ECDC4']
      ];

      for (const cat of defaultCategories) {
        await db.query(
          'INSERT INTO categories (name, slug, description, color) VALUES (?, ?, ?, ?)',
          cat
        );
      }
      console.log('✅ Default categories inserted');
    }

    // 2. Tags
    const [tags] = await db.query('SELECT COUNT(*) as count FROM tags');
    if (tags[0].count === 0) {
      const defaultTags = [
        ['React', 'react'],
        ['JavaScript', 'javascript'],
        ['TypeScript', 'typescript'],
        ['Frontend', 'frontend'],
        ['Backend', 'backend'],
        ['Node.js', 'nodejs']
      ];

      for (const tag of defaultTags) {
        await db.query('INSERT INTO tags (name, slug) VALUES (?, ?)', tag);
      }
      console.log('✅ Default tags inserted');
    }

    // 3. Admin User
    const [users] = await db.query('SELECT COUNT(*) as count FROM users');
    if (users[0].count === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await db.query(
        `INSERT INTO users (username, email, password, first_name, last_name, role) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        ['admin', 'admin@blogsphere.com', hashedPassword, 'Admin', 'User', 'admin']
      );
      console.log('✅ Admin user created (User: admin, Pass: admin123)');
    }
  } catch (error) {
    console.error('❌ Error inserting default data:', error.message);
  }
};

// ይህ ፋይል በቀጥታ ከተነሳ (node migrate.js ከተባለ) እንዲሰራ
if (require.main === module) {
  createTables().then(() => process.exit());
}

module.exports = createTables;