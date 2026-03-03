import express from 'express';
import Match from '../models/Match.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const matches = await Match.find().sort({ matchDate: 1 });
    res.json(matches);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { teamA, teamB, matchDate, venue } = req.body;
    if (!teamA || !teamB || !matchDate || !venue) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const match = await Match.create({ teamA, teamB, matchDate, venue, createdBy: req.userId });
    res.status(201).json(match);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id/stats', authMiddleware, async (req, res) => {
  try {
    const { goalsTeamA, goalsTeamB } = req.body;
    const update = {};
    if (typeof goalsTeamA === 'number') update.goalsTeamA = goalsTeamA;
    if (typeof goalsTeamB === 'number') update.goalsTeamB = goalsTeamB;
    const match = await Match.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!match) return res.status(404).json({ error: 'Match not found' });
    res.json(match);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
