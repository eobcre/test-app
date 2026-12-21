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
        LEFT JOIN permissions p ON u.id = p.user_id
        WHERE u.is_deleted = FALSE;`,
    );
    return res.json({ users: result.rows });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error to get user info...',
    });
  }
});

// get selected user
router.get('/:userId', verifyToken, async (req, res) => {
  console.log('userId:', req.params.userId);

  try {
    const result = await pool.query(
      `SELECT can_read, can_edit, can_delete
       FROM permissions
       WHERE user_id = $1`,
      [req.params.userId],
    );

    console.log('DB result:', result.rows);

    res.json({
      permissions: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error...' });
    console.error('Get Permissions API Error:', error);
  }
});

// remove users
router.patch('/remove/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(req.params.id);

    const result = await pool.query(
      `UPDATE users
       SET is_deleted = TRUE
       WHERE id = $1
       RETURNING id`,
      [id],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: 'User not found...',
      });
    }
    return res.status(200).json({
      message: 'User removed.',
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Faied to remove...',
    });
  }
});

// update and save user permissions
router.put('/:userId/permissions', verifyToken, async (req, res) => {
  const { userId } = req.params;
  const { can_read, can_edit, can_delete } = req.body;

  try {
    const result = await pool.query(
      `UPDATE permissions
       SET can_read = $1, can_edit = $2, can_delete = $3
       WHERE user_id = $4
       RETURNING *`,
      [can_read, can_edit, can_delete, userId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: 'User not found...',
      });
    }

    return res.json({
      message: 'Permissions updated successfully.',
      permissions: result.rows[0],
    });
  } catch (error) {
    console.error('Update Permissions API Error:', error);
    return res.status(500).json({
      message: 'Error updating permissions.',
    });
  }
});

export default router;
