const db = require('../config/database');

// 1. ሁሉንም ምድቦች ለማውጣት (GET)
exports.getAllCategories = async (req, res) => {
  try {
    const { limit = 10, withCount = false } = req.query;

    let query = 'SELECT * FROM categories ORDER BY name';
    if (limit) {
      query += ` LIMIT ${parseInt(limit)}`;
    }

    const [categories] = await db.execute(query);

    if (withCount === 'true' || withCount === true) {
      for (let category of categories) {
        const [count] = await db.execute(
          'SELECT COUNT(*) as post_count FROM posts WHERE category_id = ? AND is_published = TRUE',
          [category.id]
        );
        category.post_count = count[0].post_count;
      }
    }

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching categories'
    });
  }
};

// 2. አንድን ምድብ በ Slug ለማውጣት (GET)
exports.getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const [categories] = await db.execute(
      'SELECT * FROM categories WHERE slug = ?',
      [slug]
    );

    if (categories.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    const category = categories[0];

    const [count] = await db.execute(
      'SELECT COUNT(*) as post_count FROM posts WHERE category_id = ? AND is_published = TRUE',
      [category.id]
    );
    category.post_count = count[0].post_count;

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching category'
    });
  }
};

// 3. አዲስ ምድብ ለመጨመር (POST) - *** አዲሱ ኮድ ***
exports.createCategory = async (req, res) => {
  try {
    const { name, slug, description, color } = req.body;

    // መረጃ መሟላቱን ቼክ እናድርግ
    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both name and slug'
      });
    }

    const query = 'INSERT INTO categories (name, slug, description, color) VALUES (?, ?, ?, ?)';
    const values = [name, slug, description || null, color || '#3B82F6'];

    const [result] = await db.execute(query, values);

    res.status(201).json({
      success: true,
      message: 'Category created successfully!',
      data: {
        id: result.insertId,
        name,
        slug,
        description,
        color
      }
    });
  } catch (error) {
    console.error('Create category error:', error);
    // ዳታቤዝ ላይ Slug ተመሳሳይ ከሆነ የሚመጣ ስህተት
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'A category with this slug already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error creating category'
    });
  }
};