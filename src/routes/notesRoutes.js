import express from "express";
import Note from "../models/noteModel.js";

const router = express.Router();


//Obtener todas las notas
router.get('/', async (req, res) => {
    try {
        const allNotes = await Note.find();
        res.json(allNotes);
    } catch (e) {
        console.error("Error al obtener las notas", e);
        res.status(500).json({ error: 'Internal server error' });
    }
})

//Obtener una nota por id
router.get('/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const note = await Note.findById(id);
         if (!note) {
            return res.status(404).json({ error: 'Nota no encontrada' });
         }

         res.status(200).json(note);
    } catch (e) {
        console.error("Error al obtener la nota", e);
        res.status(500).json({ error: 'Internal server error' });
    }
})

//Crear una nota
router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;
        const newNote = new Note({ title, description });

        const savedNote = await newNote.save();
        
        if (savedNote) {
            res.status(201).json({ mensaje: 'Nota creada correctamente', note: savedNote });
        }
        
    } catch (e) {
        console.error("Error al crear la nota", e);
        res.status(500).json({ error: 'Internal server error' });
    } 
})

//Eliminar una nota
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({ error: 'Nota no encontrada' });
        }
        res.status(200).json({ mensaje: 'Nota eliminada correctamente' });
    } catch (e) {
        console.error("Error al eliminar la nota", e);
        res.status(500).json({ error: 'Internal server error' });
    }
})

// Editar una nota
router.put('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { title, description } = req.body;
        const updateNote = await Note.findByIdAndUpdate(id, { title, description }, { new: true });

        if (!updateNote) {
            return res.status(404).json({ error: 'Nota no encontrada' });
        }
        res.status(200).json({ mensaje: 'Nota editada correctamente', note: updateNote });
    } catch (e) {
        console.error("Error al editar la nota", e);
        res.status(500).json({ error: 'Internal server error' });
    }
})

export default router;