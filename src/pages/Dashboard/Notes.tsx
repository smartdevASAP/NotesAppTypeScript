// import { useAuth } from "../../context/AuthContext";
import { useAuth } from "../../context";
const Notes = () => {
  const { noteInput, setNoteInput, handleCreate, notes } = useAuth();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Notes</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Write a note..."
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
          className="p-2 border border-gray-300 rounded w-full"
        />
        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul>
        {notes.map((note, i) => (
          <li key={i} className="bg-white p-2 mb-2 rounded shadow">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
