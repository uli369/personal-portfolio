import express from "express";
import {
  getAllContacts,
  getContactById,
  createContact,
  updateContactById,
  deleteContactById,
  deleteAllContacts
} from "../controllers/contactController.js";

const router = express.Router();

router.get("/", getAllContacts);
router.get("/:id", getContactById);
router.post("/", createContact);
router.put("/:id", updateContactById);
router.delete("/:id", deleteContactById);
router.delete("/", deleteAllContacts);

export default router;
