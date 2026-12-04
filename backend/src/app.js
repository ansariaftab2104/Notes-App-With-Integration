const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express")
const cors = require("cors")
const app = express()
app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
})) // Subkuch allow karna hain toh * aayega -> cors({"*"})

// const mongoose = require("mongoose"); // now mongoose ko require karne ki zarurat nahi hain
const connectDb = require("./config/database");
const notesModel = require("./models/notes.model");
const createNotesController = require("./controllers/notes.controller");
// 6. require/import notes.route.js
const notesRoute = require("./routes/notes.route")

app.get("/", (req, res)=>{
    res.send("Your On Landing Page...")
})

// 7. path denge -> /notes ye 1 path jisme notesRoute naam ka page link hoo gya.
app.use("/notes", notesRoute) // Create 

// app.post("/create", createNotesController) // 5. app.post hatt jayega 


connectDb()


module.exports = app;