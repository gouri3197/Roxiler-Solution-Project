const express = require('express');
const db = require('../config/db');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

// === CREATE a Review ===
router.post('/',authenticateToken, async (req, res) => {
  const { store_title, review_text, rating } = req.body;
    console.log('Decoded user:', req.user);
  const userId = req.user.userId;

  if (!store_title || !review_text || !rating) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    await db.promise().query(
      'INSERT INTO reviews (user_id, store_title, review_text, rating) VALUES (?, ?, ?, ?)',
      [userId, store_title, review, rating]
    );
    res.status(201).json({ message: 'Review added successfully' });
  } catch (err) {
    console.error('Create review error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// === READ All Reviews ===
router.get('/', async (req, res) => {
  try {
    const [reviews] = await db.promise().query(`
      SELECT r.id, r.store_title, r.review, r.rating, u.name AS reviewer
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      ORDER BY r.id DESC
    `);
    res.status(200).json(reviews);
  } catch (err) {
    console.error('Fetch reviews error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// === UPDATE a Review ===
router.put('/:id', authenticateToken, async (req, res) => {
  const { store_title, review_text, rating } = req.body;
  const userId = req.user.userId;
  const reviewId = req.params.id;

  try {
    // Update only if the review belongs to the user
    const [result] = await db.promise().query(
      'UPDATE reviews SET store_title = ?, review = ?, rating = ? WHERE id = ? AND user_id = ?',
      [store_title, review_text, rating, reviewId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(403).json({ error: 'You can only edit your own reviews' });
    }

    res.status(200).json({ message: 'Review updated successfully' });
  } catch (err) {
    console.error('Update review error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// === DELETE a Review ===
router.delete('/:id', authenticateToken, async (req, res) => {
  const userId = req.user.userId;
  const reviewId = req.params.id;

  try {
    const [result] = await db.promise().query(
      'DELETE FROM reviews WHERE id = ? AND user_id = ?',
      [reviewId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(403).json({ error: 'You can only delete your own reviews' });
    }

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (err) {
    console.error('Delete review error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
