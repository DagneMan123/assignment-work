const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // ተጠቃሚው Login ማድረጉን የሚያረጋግጥ
const upload = require('../config/multer'); // ፎቶ ለመቀበል (Multer)
const {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost, // አዲስ የተጨመረ
  deletePost, // አዲስ የተጨመረ
  likePost
} = require('../controllers/postController');

// 1. ሁሉንም ፖስቶች ለማምጣት
router.get('/', getAllPosts);

// 2. አንድን ፖስት በስሙ (Slug) ለመፈለግ
router.get('/:slug', getPostBySlug);

// 3. አዲስ ፖስት ለመፍጠር (Login ያስፈልጋል + ፎቶ ይቀበላል)
// ማሳሰቢያ፡ 'featuredImage' የሚለው ስም ከFrontend FormData ጋር አንድ መሆን አለበት
router.post('/', auth, upload.single('featuredImage'), createPost);

// 4. ፖስት ለማስተካከል (Login ያስፈልጋል + ፎቶ መቀየር ይቻላል)
// እዚህ ጋር ID ወይም Slug መጠቀም ትችላለህ፤ እኔ በ ID አድርጌዋለሁ
router.put('/:id', auth, upload.single('featuredImage'), updatePost);

// 5. ፖስት ለማጥፋት (Login ያስፈልጋል)
router.delete('/:id', auth, deletePost);

// 6. ፖስት ላይ Like ለማድረግ
router.post('/:slug/like', auth, likePost);

module.exports = router;