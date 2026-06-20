import db from '../config/db.js';

// User database operations
export const createUser = (id, username, password) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO users (id, username, password) VALUES (?, ?, ?)`;
    db.run(query, [id, username, password], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id, username });
      }
    });
  });
};

export const getUserByUsername = (username) => {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM users WHERE username = ?`;
    db.get(query, [username], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

export const getUserById = (id) => {
  return new Promise((resolve, reject) => {
    const query = `SELECT id, username, created_at FROM users WHERE id = ?`;
    db.get(query, [id], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

// Task database operations
export const createTask = (id, userId, title, description, status) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO tasks (id, user_id, title, description, status) VALUES (?, ?, ?, ?, ?)`;
    db.run(query, [id, userId, title, description, status], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id, userId, title, description, status });
      }
    });
  });
};

export const getTasks = (userId, { status, search, page = 1, limit = 6, sort = 'desc' }) => {
  return new Promise((resolve, reject) => {
    let baseQuery = `FROM tasks WHERE user_id = ?`;
    const params = [userId];

    if (status && status !== 'All') {
      baseQuery += ` AND status = ?`;
      params.push(status);
    }

    if (search) {
      baseQuery += ` AND title LIKE ?`;
      params.push(`%${search}%`);
    }

    // First count total matching records
    const countQuery = `SELECT COUNT(*) as count ${baseQuery}`;
    
    db.get(countQuery, params, (err, countRow) => {
      if (err) {
        return reject(err);
      }
      
      const total = countRow ? countRow.count : 0;
      
      // Now fetch tasks
      const order = sort === 'oldest' ? 'ASC' : 'DESC';
      let selectQuery = `SELECT * ${baseQuery} ORDER BY created_at ${order}`;
      
      // Pagination
      const offset = (page - 1) * limit;
      selectQuery += ` LIMIT ? OFFSET ?`;
      
      const selectParams = [...params, limit, offset];
      
      db.all(selectQuery, selectParams, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve({ tasks: rows, total });
        }
      });
    });
  });
};

export const getTaskById = (taskId, userId) => {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM tasks WHERE id = ? AND user_id = ?`;
    db.get(query, [taskId, userId], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

export const updateTask = (taskId, userId, updates) => {
  return new Promise((resolve, reject) => {
    const keys = Object.keys(updates);
    if (keys.length === 0) {
      return reject(new Error('No fields to update'));
    }

    const setClause = keys.map((key) => `${key} = ?`).join(', ');
    const params = [...Object.values(updates), taskId, userId];
    const query = `UPDATE tasks SET ${setClause} WHERE id = ? AND user_id = ?`;

    db.run(query, params, function (err) {
      if (err) {
        reject(err);
      } else if (this.changes === 0) {
        reject(new Error('Task not found or unauthorized'));
      } else {
        resolve({ id: taskId, ...updates });
      }
    });
  });
};

export const deleteTask = (taskId, userId) => {
  return new Promise((resolve, reject) => {
    const query = `DELETE FROM tasks WHERE id = ? AND user_id = ?`;
    db.run(query, [taskId, userId], function (err) {
      if (err) {
        reject(err);
      } else if (this.changes === 0) {
        reject(new Error('Task not found or unauthorized'));
      } else {
        resolve({ id: taskId });
      }
    });
  });
};
