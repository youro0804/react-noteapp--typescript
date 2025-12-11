export interface Note {
  id: string;
  title: string;
  content: string;
  modDate: Date;
}

import { useEffect, useState } from 'react';
import './App.css';
import Main from './components/Main';
import Sidebar from './components/Sidebar';

function App() {
  const loadInitialNotes = (): Note[] => {
    const jsonString = localStorage.getItem('notes');
    if (!jsonString) return [];

    try {
      const parsedNotes = JSON.parse(jsonString) as Note[];
      return parsedNotes.map((note) => ({
        ...note,
        modDate: new Date(note.modDate),
      }));
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const [notes, setNotes] = useState<Note[]>(loadInitialNotes);
  const [activeNote, setActiveNote] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote: Note = {
      id: String(new Date().getTime()),
      title: '',
      content: '',
      modDate: new Date(),
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id: string) => {
    const filterNotes = notes.filter((note) => note.id !== id);
    setNotes(filterNotes);
  };

  const handleActiveNote = (id: string): void => {
    setActiveNote(id);
  };

  const getActiveNote = () => {
    return notes.find((note) => note.id === activeNote);
  };

  const onUpdateNote = (updatedNote: Note): void => {
    const updatedNotesArray: Note[] = notes.map((note) => {
      if (note.id === updatedNote.id) {
        return updatedNote;
      } else {
        return note;
      }
    });

    setNotes(updatedNotesArray);
  };

  return (
    <div className="App">
      <Sidebar
        onAddNote={addNote}
        notes={notes}
        onDeleteNote={deleteNote}
        activeNoteId={activeNote}
        onNoteSelect={handleActiveNote}
      />
      <Main activeNote={getActiveNote()} updateNote={onUpdateNote} />
    </div>
  );
}

export default App;
