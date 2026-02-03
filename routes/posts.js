import express from 'express';
import { query } from '../db.js';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const result = await query('SELECT * FROM posts ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching posts', err);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

router.post('/', async (req, res) => {
  const { titulo, img, descripcion } = req.body || {};

  if (!titulo || !img || !descripcion) {
    return res.status(400).json({ error: 'titulo, img y descripcion son requeridos' });
  }

  try {
    const insertQuery =
      'INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, 0) RETURNING *';
    const values = [titulo, img, descripcion];
    const result = await query(insertQuery, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating post', err);
    res.status(500).json({ error: 'Failed to create post' });
  }
});

export default router;
