const db = require('../config/database');

class User {
  static async create(userData) {
    const [result] = await db.execute(
      `INSERT INTO users (username, email, password, first_name, last_name, avatar, bio, role) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userData.username,
        userData.email,
        userData.password,
        userData.first_name,
        userData.last_name,
        userData.avatar || null,
        userData.bio || null,
        userData.role || 'user'
      ]
    );
    return this.findById(result.insertId);
  }

  static async findById(id) {
    const [rows] = await db.execute(
      `SELECT id, username, email, first_name, last_name, avatar, bio, role, created_at, updated_at 
       FROM users WHERE id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  static async findByUsername(username) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return rows[0] || null;
  }

  static async update(id, userData) {
    const fields = [];
    const values = [];

    Object.keys(userData).forEach(key => {
      if (userData[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(userData[key]);
      }
    });

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    await db.execute(
      `UPDATE users SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      values
    );

    return this.findById(id);
  }
}

module.exports = User;