const notesModel = require("../models/notes.model");

// post - Create controller ->
const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;
    const newNotes = await notesModel.create({
      title,
      description,
    });

    return res.status(201).json({
      message: "Notes Created Successfully",
      data: newNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }

  // res.send({
  //     success: true,
  //     message: "Notes Created Successfully",
  //     data: newNotes,
  // })
};

// get - Read controller ->
const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await notesModel.find();

    return res.status(200).json({
      message: "All notes fetched",
      data: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// get - Read Single
const getSingleController = async (req, res) => {
  try {
    let noteId = req.params.id;

    let singleNote = await notesModel.findById(noteId);

    res.status(200).json({
      message: "Note featch successfully",
      data: singleNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// put - Update
const updateNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNote = await notesModel.findByIdAndUpdate(noteId, body, {new:true}); // noteId - Dunamic id ke liye, body - Puri information isme he hain, new:true - Postman main updated karne ke baad output per updated value dikhati hain.

    return res.status(200).json({
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// delete - Delete 
const deleteNotesController = async (req, res)=>{
   try {
     let notesId = req.params.id

    let deletedNotes = await notesModel.findByIdAndDelete(notesId)

    return res.status(200).json({
        message: "Note Deleted Successfully",
        // data: deletedNotes,
    })
   } catch (error) {
    return res.status(500).json({
        message: "Internal server error",
    })
   }
}

module.exports = {
  createNotesController,
  getAllNotesController,
  getSingleController,
  updateNotesController,
  deleteNotesController,
};
