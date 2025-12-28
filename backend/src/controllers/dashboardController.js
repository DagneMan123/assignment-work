const db = require('../config/database');

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. የተጠቃሚውን አጠቃላይ መረጃዎች (Stats) ማምጣት
    const [postsResult] = await db.execute(
      'SELECT COUNT(*) as total FROM posts WHERE author_id = ?',
      [userId]
    );

    const [viewsResult] = await db.execute(
      'SELECT COALESCE(SUM(views), 0) as total FROM posts WHERE author_id = ?',
      [userId]
    );

    const [likesResult] = await db.execute(
      `SELECT COUNT(l.id) as total FROM likes l 
       JOIN posts p ON l.post_id = p.id 
       WHERE p.author_id = ?`,
      [userId]
    );

    const [commentsResult] = await db.execute(
      `SELECT COUNT(c.id) as total FROM comments c 
       JOIN posts p ON c.post_id = p.id 
       WHERE p.author_id = ?`,
      [userId]
    );

    const stats = {
      totalPosts: postsResult[0].total,
      totalViews: viewsResult[0].total,
      totalLikes: likesResult[0].total,
      totalComments: commentsResult[0].total,
      engagementRate: postsResult[0].total > 0 
        ? Math.round((likesResult[0].total + commentsResult[0].total) / postsResult[0].total * 100) 
        : 0
    };

    // 2. የቅርብ ጊዜ ፖስቶችን ማምጣት (Published ይሁኑ አይሁኑ ሁሉንም ያመጣል)
    const [recentPosts] = await db.execute(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM posts p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.author_id = ? 
       ORDER BY p.created_at DESC 
       LIMIT 5`,
      [userId]
    );

    // 3. የቅርብ ጊዜ እንቅስቃሴዎችን ማምጣት
    // እዚህ ጋር 'is_published = TRUE' የሚለውን አጥፍቼዋለሁ
    const [recentActivity] = await db.execute(
      `(SELECT 
         'published' as type,
         p.title,
         p.created_at as timestamp
       FROM posts p 
       WHERE p.author_id = ?
       ORDER BY p.created_at DESC
       LIMIT 5)
       UNION ALL
       (SELECT 
         'liked' as type,
         p.title,
         l.created_at as timestamp
       FROM likes l
       JOIN posts p ON l.post_id = p.id
       WHERE p.author_id = ?
       ORDER BY l.created_at DESC
       LIMIT 5)
       ORDER BY timestamp DESC
       LIMIT 10`,
      [userId, userId]
    );

    res.json({
      success: true,
      data: {
        stats,
        recentPosts,
        recentActivity,
        user: {
          id: req.user.id,
          username: req.user.username,
          role: req.user.role
        }
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching dashboard stats'
    });
  }
};