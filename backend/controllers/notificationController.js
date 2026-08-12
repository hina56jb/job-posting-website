const Notification = require("../models/Notification");

async function list(req, res) {
  const notifications = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ notifications });
}

async function markAllRead(req, res) {
  await Notification.updateMany({ userId: req.user._id }, { read: true });
  res.json({ ok: true });
}

module.exports = { list, markAllRead };
