import { Link } from "react-router-dom";
import { useAuth } from "./context";
function Index() {
  const { notes, clearNotes } = useAuth();
  return (
    <>
      <nav className="flex mb-8 justify-between border-b border-gray-200 p-2 items-center">
        <p className="text-2xl">LOGO</p>
        <ul className="flex gap-4">
          <Link to="/profile">
            <li className="cursor-pointer">Profile</li>
          </Link>
          <Link to="/create">
            <li className="cursor-pointer">Create</li>
          </Link>
        </ul>
      </nav>
      <section>
        <h1 className="text-2xl font-bold text-gray-600 text-center p-4 mb-8">
          Recently Added Notes
        </h1>
        {notes.map((note, id) => {
          return <p key={id}>{note}</p>;
        })}
        {notes.length === 0 ? (
          <p className="text-2xl font-bold">No notes added yet</p>
        ) : (
          <p className="text-2xl font-bold">Total added {notes.length}</p>
        )}
        <button
          onClick={() => clearNotes()}
          className="mt-6 bg-blue-500 p-4 rounded-sm shadow-sm text-white font-bold"
        >
          Clear All
        </button>
      </section>
    </>
  );
}

export default Index;
