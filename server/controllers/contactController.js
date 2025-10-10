import Contact from "../models/Contact.js";

export const getAllContacts = async (req, res) => {
  try {
    const items = await Contact.find();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getContactById = async (req, res) => {
  try {
    const item = await Contact.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const createContact = async (req, res) => {
  try {
    const item = await Contact.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      email: req.body.email
    });
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const updateContactById = async (req, res) => {
  try {
    const item = await Contact.findByIdAndUpdate(
      req.params.id,
      {
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        email: req.body.email
      },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const deleteContactById = async (req, res) => {
  try {
    const item = await Contact.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ deleted: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const deleteAllContacts = async (req, res) => {
  try {
    const r = await Contact.deleteMany({});
    res.json({ deletedCount: r.deletedCount });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
