const db = require('../config/database');
const { generateSlug, calculateReadTime, paginate } = require('../utils/helpers');

// 1. ሁሉንም ፖስቶች ማምጫ (Blog, Home, and Dashboard)
exports.getAllPosts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      category,
      tag,
      search,
      author_id,
      status 
    } = req.query;

    const { limit: queryLimit, offset } = paginate(page, limit);

    // ማሳሰቢያ፡ p.featured_image AS featuredImage ማድረጋችን ለ React አስፈላጊ ነው
    let query = `
      SELECT 
        p.*,
        p.featured_image AS featuredImage, 
        u.username as author_username,
        u.first_name as author_first_name,
        u.last_name as author_last_name,
        u.avatar as author_avatar,
        c.name as category_name,
        c.slug as category_slug,
        c.color as category_color,
        (SELECT COUNT(*) FROM likes WHERE post_id = p.id) as likes_count,
        (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comments_count
      FROM posts p
      LEFT JOIN users u ON p.author_id = u.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;

    const params = [];

    if (author_id) {
      query += ' AND p.author_id = ?';
      params.push(author_id);
    }

    if (status === 'published') {
      query += ' AND p.is_published = TRUE';
    } else if (status === 'draft') {
      query += ' AND p.is_published = FALSE';
    } else if (!author_id) { 
      query += ' AND p.is_published = TRUE';
    }

    if (category) {
      query += ' AND (c.slug = ? OR c.name = ?)';
      params.push(category, category);
    }

    if (search) {
      query += ' AND (p.title LIKE ? OR p.excerpt LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` GROUP BY p.id ORDER BY p.${sortBy} ${sortOrder} LIMIT ? OFFSET ?`;
    params.push(parseInt(queryLimit), parseInt(offset));

    const [posts] = await db.execute(query, params);

    let countQuery = 'SELECT COUNT(*) as total FROM posts p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1';
    const countParams = [];
    if (author_id) { countQuery += ' AND p.author_id = ?'; countParams.push(author_id); }
    if (category) { countQuery += ' AND (c.slug = ? OR c.name = ?)'; countParams.push(category, category); }
    if (status === 'published' || (!author_id)) { countQuery += ' AND p.is_published = TRUE'; }

    const [countResult] = await db.execute(countQuery, countParams);
    const total = countResult[0].total;

    for (const post of posts) {
      const [tags] = await db.execute(
        `SELECT t.id, t.name, t.slug FROM tags t 
         JOIN post_tags pt ON t.id = pt.tag_id 
         WHERE pt.post_id = ?`, [post.id]
      );
      post.tags = tags;
    }

    res.json({
      success: true,
      data: posts,
      meta: {
        total,
        page: parseInt(page),
        limit: parseInt(queryLimit),
        totalPages: Math.ceil(total / queryLimit)
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// 2. አንድን ፖስት በSlug ማምጫ
exports.getPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const [posts] = await db.execute(
      `SELECT p.*, p.featured_image AS featuredImage,
              u.id as author_id, u.username as author_username, u.first_name as author_first_name, u.last_name as author_last_name, u.avatar as author_avatar, 
              c.name as category_name, c.slug as category_slug, c.color as category_color
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`, [slug]
    );

    if (posts.length === 0) return res.status(404).json({ success: false, message: 'Post not found' });

    const post = posts[0];
    const [tags] = await db.execute(`SELECT t.name, t.slug FROM tags t JOIN post_tags pt ON t.id = pt.tag_id WHERE pt.post_id = ?`, [post.id]);
    post.tags = tags;

    await db.execute('UPDATE posts SET views = views + 1 WHERE id = ?', [post.id]);

    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. አዲስ ፖስት መፍጠሪያ (SAVE TO DATABASE)
exports.createPost = async (req, res) => {
  try {
    console.log("File detected:", req.file); // Debugging: ተርሚናልህ ላይ ፋይሉ መምጣቱን እይ
    
    const { title, excerpt, content, category, tags } = req.body;
    const isPublished = req.body.isPublished === 'true' || req.body.isPublished === true ? 1 : 0;
    const authorId = req.user.id;

    if (!title || !content || !category) {
      return res.status(400).json({ success: false, message: 'ርዕስ፣ ይዘት እና ካቴጎሪ ያስፈልጋሉ' });
    }

    const [categoryRows] = await db.execute('SELECT id FROM categories WHERE slug = ? OR name = ?', [category, category]);
    if (categoryRows.length === 0) {
      return res.status(400).json({ success: false, message: 'ትክክለኛ ካቴጎሪ ይምረጡ' });
    }
    const categoryId = categoryRows[0].id;

    const slug = generateSlug(title);
    const readTime = calculateReadTime(content);
    
    // ለዳታቤዝ የሚላከው ትክክለኛው Image Path
    const featured_image = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await db.execute(
      `INSERT INTO posts (title, slug, excerpt, content, featured_image, author_id, category_id, read_time, is_published) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, excerpt || '', content, featured_image, authorId, categoryId, readTime, isPublished]
    );

    const postId = result.insertId;

    if (tags) {
      const tagList = Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim());
      for (const tagName of tagList) {
        if (!tagName) continue;
        const tagSlug = tagName.toLowerCase().replace(/\s+/g, '-');
        await db.execute('INSERT IGNORE INTO tags (name, slug) VALUES (?, ?)', [tagName, tagSlug]);
        const [tagRow] = await db.execute('SELECT id FROM tags WHERE slug = ?', [tagSlug]);
        await db.execute('INSERT IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)', [postId, tagRow[0].id]);
      }
    }

    res.status(201).json({
      success: true,
      message: 'ፖስቱ ተመዝግቧል!',
      data: { id: postId, slug, featuredImage: featured_image }
    });

  } catch (error) {
    console.error('Create Post Error:', error);
    res.status(500).json({ success: false, message: "ሴቭ ማድረግ አልተቻለም" });
  }
};

// 4. ፖስት ማስተካከያ (Update)
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, excerpt, content, category, isPublished } = req.body;
    const userId = req.user.id;

    const [existing] = await db.execute('SELECT * FROM posts WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Post not found' });
    
    if (existing[0].author_id !== userId) {
      return res.status(403).json({ success: false, message: 'ፈቃድ የለዎትም' });
    }

    let featuredImage = existing[0].featured_image;
    if (req.file) {
      featuredImage = `/uploads/${req.file.filename}`;
    }

    let categoryId = existing[0].category_id;
    if (category) {
      const [catRow] = await db.execute('SELECT id FROM categories WHERE slug = ? OR name = ?', [category, category]);
      if (catRow.length > 0) categoryId = catRow[0].id;
    }

    await db.execute(
      `UPDATE posts SET title = ?, excerpt = ?, content = ?, featured_image = ?, category_id = ?, is_published = ? WHERE id = ?`,
      [
        title || existing[0].title, 
        excerpt || existing[0].excerpt, 
        content || existing[0].content, 
        featuredImage,
        categoryId,
        isPublished !== undefined ? (isPublished === 'true' || isPublished === true ? 1 : 0) : existing[0].is_published,
        id
      ]
    );

    res.json({ success: true, message: 'ተስተካክሏል' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. ፖስት ማጥፊያ (Delete)
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute('DELETE FROM posts WHERE id = ? AND author_id = ?', [id, req.user.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "ፖስቱ አልተገኘም" });
    }
    
    res.json({ success: true, message: 'ተሰርዟል' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 6. Like Post (Toggle Logic)
exports.likePost = async (req, res) => {
  try {
    const { slug } = req.params;
    const userId = req.user.id;
    
    const [post] = await db.execute('SELECT id FROM posts WHERE slug = ?', [slug]);
    if (post.length === 0) return res.status(404).json({ success: false, message: 'Post not found' });
    
    const postId = post[0].id;

    // መጀመሪያ ላይክ ማድረጉን ቼክ እናደርጋለን
    const [check] = await db.execute('SELECT * FROM likes WHERE user_id = ? AND post_id = ?', [userId, postId]);

    if (check.length > 0) {
      // ካለ አጥፋው (Unlike)
      await db.execute('DELETE FROM likes WHERE user_id = ? AND post_id = ?', [userId, postId]);
    } else {
      // ከሌለ ጨምረው (Like)
      await db.execute('INSERT INTO likes (user_id, post_id) VALUES (?, ?)', [userId, postId]);
    }
    
    // ጠቅላላ የላይክ ብዛቱን ማዘመን
    await db.execute('UPDATE posts SET likes = (SELECT COUNT(*) FROM likes WHERE post_id = ?) WHERE id = ?', [postId, postId]);

    res.json({ success: true, message: check.length > 0 ? 'Unliked' : 'Liked' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};