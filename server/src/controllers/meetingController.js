const Meeting = require('../models/Meeting');
const aiService = require('../services/aiService');

exports.list = async (req, res, next) => {
  try {
    const meetings = await Meeting.find().sort({ createdAt: -1 });
    res.json(meetings);
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const m = await Meeting.findById(req.params.id);
    if (!m) return res.status(404).json({ error: 'Not found' });
    res.json(m);
  } catch (e) { next(e); }
};

exports.extract = async (req, res, next) => {
  try {
    const { notes } = req.body;
    if (!notes || typeof notes !== 'string' || notes.trim().length < 10) {
      return res.status(400).json({ error: 'Meeting notes must be at least 10 characters' });
    }
    const extracted = await aiService.extract(notes.trim());
    const meeting = await Meeting.create({ notes: notes.trim(), ...extracted });
    res.status(201).json(meeting);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const m = await Meeting.findByIdAndDelete(req.params.id);
    if (!m) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (e) { next(e); }
};
