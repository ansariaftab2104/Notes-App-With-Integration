// 1. express require 
const express = require("express");
const { createNotesController, getAllNotesController, getSingleController, updateNotesController, deleteNotesController } = require("../controllers/notes.controller");


// 2. Creating Router
const router = express.Router()

// 4. router se api banao aur usme controller laga do.
// Create - post
router.post("/create", createNotesController)

// get - Read all notes
router.get("/allNotes", getAllNotesController)

// get - Read single note
router.get("/:id", getSingleController)

// put - Update via put
router.put("/:id", updateNotesController)

// delete - Delete 
router.delete("/:id", deleteNotesController)


// 3. export 
module.exports = router;