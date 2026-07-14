import Note from "../models/Note.js";

export async function getAllNotes(_, res) { // tutaj _ zamiast req bo nie jest używany/potrzebny
    try {
        const notes = await Note.find().sort({createdAt: -1}); //newest first sort
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller: ", error);
        res.status(500).json({message:"Internal server error"});
    }
}; 

/* drugi sposób na to
export const getAllNotes = (req, res) => {
    res.send("you just fetched the notes");
};
różnica to np. to że funkcja może być async, a const nie - 
da się to zrobić nadal ale wyglądałoby to tak:
export const getAllNotes = async (req, res) =>
*/

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({message:"Note not found"});
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller: ", error);
        res.status(500).json({message:"Internal server error"});
    }
};

export async function createNote(req, res) {
    try {
        const {title, content} = req.body;
        const note = new Note({title:title, content:content});

        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in createNote controller: ", error);
        res.status(500).json({message:"Internal server error"});
    }
};

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            {title, content},
            {
                new: true,
            }
        );
        if (!updatedNote) return res.status(404).json({message:"Note not found"});
        res.status(200).json(updatedNote);
    } catch (error) {
        console.error("Error in updateNote controller: ", error);
        res.status(500).json({message:"Internal server error"});
    }
};

export async function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) return res.status(404).json({message:"Note not found"});
        res.status(200).json({message:"Note deleted succesfully"});
    } catch (error) {
        console.error("Error in deleteNote controller: ", error);
        res.status(500).json({message:"Internal server error"});
    }
};