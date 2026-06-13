const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = "./notes.json";

// GET ALL NOTES
app.get("/notes", (req, res) => {
  fs.readFile(FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading notes" });
    }

    res.json(JSON.parse(data || "[]"));
  });
});

// ADD NOTE
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  fs.readFile(FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Error reading notes" });
    }

    const notes = JSON.parse(data || "[]");

    const newNote = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    notes.push(newNote);

    fs.writeFile(FILE, JSON.stringify(notes, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "Error saving note" });
      }

      res.status(201).json(newNote);
    });
  });
});

// UPDATE NOTE
app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  fs.readFile(FILE, "utf8", (err, data) => {
    const notes = JSON.parse(data || "[]");

    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, title, content }
        : note
    );

    fs.writeFile(
      FILE,
      JSON.stringify(updatedNotes, null, 2),
      (err) => {
        if (err) {
          return res
            .status(500)
            .json({ message: "Error updating note" });
        }

        res.json({ message: "Note updated" });
      }
    );
  });
});

// DELETE NOTE
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  fs.readFile(FILE, "utf8", (err, data) => {
    const notes = JSON.parse(data || "[]");

    const filteredNotes = notes.filter(
      (note) => note.id !== id
    );

    fs.writeFile(
      FILE,
      JSON.stringify(filteredNotes, null, 2),
      (err) => {
        if (err) {
          return res
            .status(500)
            .json({ message: "Error deleting note" });
        }

        res.json({ message: "Note deleted" });
      }
    );
  });
});

app.get("/", (req, res) => {
  res.send("Server Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});