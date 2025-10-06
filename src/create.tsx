import { useAuth } from "./context";
function Create() {
  const { setNotes, handleCreate } = useAuth();
  return (
    <div>
      <h1 className="test-3xl font-bold text-gray-500 mb-8">Create Note</h1>
      <input
        type="text"
        onChange={(e) => setNotes(e.target.value)}
        className="h-[40px] border-1 border-gray-100 rounded-sm bg-gray-100"
      />{" "}
      <br />
      <button
        className="p-2 rounded-sm bg-blue-500 text-white font-bold"
        onClick={() => handleCreate()}
      >
        Add{" "}
      </button>
    </div>
  );
}

export default Create;
