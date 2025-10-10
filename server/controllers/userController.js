import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
  try {
    const items = await User.find();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const item = await User.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const now = new Date();
    const item = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      created: now,
      updated: now
    });
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const updateUserById = async (req, res) => {
  try {
    const item = await User.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        updated: new Date()
      },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const deleteUserById = async (req, res) => {
  try {
    const item = await User.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ deleted: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const deleteAllUsers = async (req, res) => {
  try {
    const r = await User.deleteMany({});
    res.json({ deletedCount: r.deletedCount });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
