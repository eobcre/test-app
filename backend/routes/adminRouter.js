import express from 'express';
import pool from '../db.js';
import { verifyToken } from '../middleware/verify.js';

const router = express.Router();

// get users
router.get('/users', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        u.id,
        u.name,
        u.email,
        r.name AS role,
        json_build_array(
            json_build_object('name', 'Read', 'allowed', p.can_read),
            json_build_object('name', 'Edit', 'allowed', p.can_edit),
            json_build_object('name', 'Delete', 'allowed', p.can_delete)
        ) AS permissions
        FROM users u 
        JOIN roles r ON u.role_id = r.id
        LEFT JOIN permissions p ON u.id = p.user_id;`,
    );
    return res.json({ users: result.rows });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error to get user info...',
    });
  }
});

export default router;
