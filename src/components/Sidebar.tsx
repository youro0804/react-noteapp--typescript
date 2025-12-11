import type { Note } from '../App';
import './Sidebar.css';

interface SidebarProps {
  notes: Note[];
  onAddNote: () => void;
  onDeleteNote: (id: string) => void;
  activeNoteId: string | null;
  onNoteSelect: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  onAddNote,
  notes,
  onDeleteNote,
  activeNoteId,
  onNoteSelect,
}: SidebarProps) => {

  const sortedNotes = [...notes].sort((a, b) => {
    return b.modDate.getTime() - a.modDate.getTime();
  });

  return (
    <div className="app-sidebar">
      <div className="app-sidebar-header">
        <h1>ノート</h1>
        <button onClick={onAddNote}>追加</button>
      </div>
      <div className="app-sidebar-notes">
        {sortedNotes.map((note) => (
          <div
            className={`app-sidebar-note ${
              note.id === activeNoteId && 'active'
            }`}
            key={note.id}
            onClick={() => onNoteSelect(note.id)}
          >
            <div className="sideba-note-title">
              <strong>{note.title}</strong>
              <button onClick={() => onDeleteNote(note.id)}>削除</button>
            </div>
            <p>{note.content}</p>
            <small>最後の修正日:{note.modDate.toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
