const db = require('../config/database');

// ሁሉንም ታጎች ለማምጣት
exports.getAllTags = async (req, res) => {
  try {
    const [tags] = await db.execute('SELECT * FROM tags ORDER BY name');
    res.json({
      success: true,
      data: tags
    });
  } catch (error) {
    console.error('Get tags error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching tags'
    });
  }
};

// ታግ በ slug ለመፈለግ
exports.getTagBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const [tags] = await db.execute('SELECT * FROM tags WHERE slug = ?', [slug]);

    if (tags.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tag not found'
      });
    }

    res.json({
      success: true,
      data: tags[0]
    });
  } catch (error) {
    console.error('Get tag error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching tag'
    });
  }
};