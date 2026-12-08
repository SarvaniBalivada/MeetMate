const mongoose = require('mongoose');

const actionItemSchema = new mongoose.Schema({
  task: { type: String, default: 'Not specified' },
  assignee: { type: String, default: 'Not specified' },
  deadline: { type: String, default: 'Not specified' }
}, { _id: false });

const meetingSchema = new mongoose.Schema({
  notes: { type: String, required: true },
  summary: { type: String, default: 'Not specified' },
  actionItems: { type: [actionItemSchema], default: [] },
  decisions: { type: [String], default: [] },
  nextMeeting: {
    date: { type: String, default: 'Not specified' },
    time: { type: String, default: 'Not specified' },
    agenda: { type: String, default: 'Not specified' }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Meeting', meetingSchema);
