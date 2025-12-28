const db = require('../config/database');

class Tag {
  static async create(tagData) {
    const [result] = await db.execute(
      'INSERT INTO tags (name, slug) VALUES (?, ?)',
      [tagData.name, tagData.slug]
    );
    return this.findById(result.insertId);
  }

  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM tags WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async findBySlug(slug) {
    const [rows] = await db.execute(
      'SELECT * FROM tags WHERE slug = ?',
      [slug]
    );
    return rows[0] || null;
  }

  static async findOrCreate(name) {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    let tag = await this.findBySlug(slug);
    
    if (!tag) {
      tag = await this.create({ name, slug });
    }
    
    return tag;
  }

  static async findAll(params = {}) {
    const { limit } = params;
    let query = 'SELECT * FROM tags ORDER BY name';
    
    if (limit) {
      query += ` LIMIT ${parseInt(limit)}`;
    }

    const [rows] = await db.execute(query);
    return rows;
  }

  static async getPostCount(id) {
    const [count] = await db.execute(
      'SELECT COUNT(*) as post_count FROM post_tags WHERE tag_id = ?',
      [id]
    );
    return count[0].post_count;
  }
}

module.exports = Tag;