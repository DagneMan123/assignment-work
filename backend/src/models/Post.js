const db = require('../config/database');

class Post {
  static async create(postData) {
    const [result] = await db.execute(
      `INSERT INTO posts (title, slug, excerpt, content, featured_image, author_id, category_id, read_time, is_published) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        postData.title,
        postData.slug,
        postData.excerpt || '',
        postData.content,
        postData.featured_image || null,
        postData.author_id,
        postData.category_id,
        postData.read_time || 5,
        postData.is_published || true
      ]
    );
    return this.findById(result.insertId);
  }

  static async findById(id) {
    const [rows] = await db.execute(
      `SELECT p.*, 
              u.username as author_username,
              u.first_name as author_first_name,
              u.last_name as author_last_name,
              u.avatar as author_avatar,
              c.name as category_name,
              c.slug as category_slug,
              c.color as category_color
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  static async findBySlug(slug) {
    const [rows] = await db.execute(
      `SELECT p.*, 
              u.username as author_username,
              u.first_name as author_first_name,
              u.last_name as author_last_name,
              u.avatar as author_avatar,
              c.name as category_name,
              c.slug as category_slug,
              c.color as category_color
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`,
      [slug]
    );
    return rows[0] || null;
  }

  static async findAll(params = {}) {
    const {
      page = 1,
      limit = 10,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      category,
      tag,
      search,
      author_id
    } = params;

    const offset = (page - 1) * limit;
    let query = `
      SELECT p.*, 
             u.username as author_username,
             u.first_name as author_first_name,
             u.last_name as author_last_name,
             u.avatar as author_avatar,
             c.name as category_name,
             c.slug as category_slug,
             c.color as category_color,
             (SELECT COUNT(*) FROM likes WHERE post_id = p.id) as likes,
             (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comments_count
      FROM posts p
      LEFT JOIN users u ON p.author_id = u.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_published = TRUE
    `;
    const queryParams = [];

    if (author_id) {
      query += ' AND p.author_id = ?';
      queryParams.push(author_id);
    }

    if (category) {
      query += ' AND c.slug = ?';
      queryParams.push(category);
    }

    if (tag) {
      query += ' AND p.id IN (SELECT post_id FROM post_tags pt JOIN tags t ON pt.tag_id = t.id WHERE t.slug = ?)';
      queryParams.push(tag);
    }

    if (search) {
      query += ' AND (p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)';
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm);
    }

    query += ` ORDER BY p.${sortBy} ${sortOrder} LIMIT ? OFFSET ?`;
    queryParams.push(limit, offset);

    const [rows] = await db.execute(query, queryParams);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM posts p WHERE p.is_published = TRUE';
    const countParams = [];

    if (author_id) {
      countQuery += ' AND p.author_id = ?';
      countParams.push(author_id);
    }

    if (category) {
      countQuery += ' AND p.category_id IN (SELECT id FROM categories WHERE slug = ?)';
      countParams.push(category);
    }

    if (tag) {
      countQuery += ' AND p.id IN (SELECT post_id FROM post_tags pt JOIN tags t ON pt.tag_id = t.id WHERE t.slug = ?)';
      countParams.push(tag);
    }

    if (search) {
      countQuery += ' AND (p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)';
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm, searchTerm);
    }

    const [countResult] = await db.execute(countQuery, countParams);

    return {
      data: rows,
      meta: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    };
  }

  static async incrementViews(id) {
    await db.execute(
      'UPDATE posts SET views = views + 1 WHERE id = ?',
      [id]
    );
  }

  static async update(id, postData) {
    const fields = [];
    const values = [];

    Object.keys(postData).forEach(key => {
      if (postData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(postData[key]);
      }
    });

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    await db.execute(
      `UPDATE posts SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  static async delete(id) {
    await db.execute('DELETE FROM posts WHERE id = ?', [id]);
  }
}

module.exports = Post;