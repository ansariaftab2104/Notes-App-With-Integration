// 1. require mongoose 
const mongoose = require("mongoose")


// 2. create Schema for notes ->
let notesSchema = new mongoose.Schema({ // new this is a keyword becouse schema is a class
    title: {
        type: String,
        required: true,
    },
    description:{
        type: String,
        required: true, 
        minlength: [10, "Minimum 20 characters are required"],
    },
})

// 3. Now create model for schema jo mongoDB main collection banata hain.
const notesModel = mongoose.model("notes", notesSchema)

// 4. export 
module.exports = notesModel