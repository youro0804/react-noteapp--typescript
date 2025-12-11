import type { Note } from '../App';
import './Main.css';

interface MainProps {
  activeNote: Note | undefined;
  updateNote: (updatedNote: Note) => void;
}

const Main: React.FC<MainProps> = ({ activeNote, updateNote }: MainProps) => {

  const onEditNote = (key: keyof Note, value: string): void => {
    if (!activeNote) return; 

    const updatedNote: Note = {
        ...activeNote,
        [key]: value,
        modDate: new Date(),
    } as Note; 

    updateNote(updatedNote);
  };

  if (!activeNote)
    return <div className="no-acitve-note">ノートが選択されていません</div>;
  return (
    <div className="app-main">
      <div className="app-main-note-edit">
        <input
          id="title"
          type="text"
          value={activeNote.title}
          onChange={(e) => onEditNote('title', e.target.value)}
        />
        <textarea
          id="content"
          placeholder="ノート内容を記入"
          value={activeNote.content}
          onChange={(e) => onEditNote('content', e.target.value)}
        ></textarea>
      </div>
      <div className="app-main-note-preview">
        <h1 className="preview-title">{activeNote.title}</h1>
        <div className="markdown-preview">{activeNote.content}</div>
        <span>{activeNote.modDate.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default Main;
