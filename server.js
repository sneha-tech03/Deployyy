const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;


app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let notes = []; // temporary storage

// Get all notes
app.get("/api/notes", (req, res) => {
    res.json(notes);
});

// Add a note
app.post("/api/notes", (req, res) => {
    const { text } = req.body;
    const newNote = {
        id: Date.now(),
        text
    };
    notes.push(newNote);
    res.json(newNote);
});

// Delete note
app.delete("/api/notes/:id", (req, res) => {
    const id = parseInt(req.params.id);
    notes = notes.filter(note => note.id !== id);
    res.json({ message: "Note deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
