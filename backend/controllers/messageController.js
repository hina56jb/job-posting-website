const Message = require("../models/Message");
const User = require("../models/User");

async function inbox(req, res) {
  const messages = await Message.find({
    $or: [{ from: req.user._id }, { to: req.user._id }],
  })
    .populate("from", "firstName lastName role")
    .populate("to", "firstName lastName role")
    .sort({ createdAt: -1 });

  const threads = new Map();
  messages.forEach((msg) => {
    const other = String(msg.from._id) === String(req.user._id) ? msg.to : msg.from;
    const key = String(other._id);
    if (!threads.has(key)) {
      threads.set(key, { user: other, lastMessage: msg.body, at: msg.createdAt, messages: [] });
    }
    threads.get(key).messages.push(msg);
  });

  res.json({ threads: [...threads.values()] });
}

async function send(req, res) {
  const to = await User.findById(req.body.to);
  if (!to) return res.status(404).json({ message: "Recipient not found" });
  const message = await Message.create({
    from: req.user._id,
    to: to._id,
    body: req.body.body,
  });
  res.status(201).json({ message });
}

module.exports = { inbox, send };
