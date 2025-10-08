import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

type AuthState = {
  username: string;
  email: string;
  password: string;
  notes: string[];
  noteInput: string;
  setUsername: (val: string) => void;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  setNoteInput: (val: string) => void;
  handleClick: (val: User) => void;
  handleCreate: () => void;
  Login: () => void;
  // setNotes:()=>any
  setNotes: React.Dispatch<React.SetStateAction<string[]>>;
  clearNotes: () => void;
};

type User = {
  username: string;
  email: string;
  password: string;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();

  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );
  const [email, setEmail] = useState(localStorage.getItem("email") || "");
  const [password, setPassword] = useState(
    localStorage.getItem("password") || ""
  );

  const [notes, setNotes] = useState<string[]>(
    JSON.parse(localStorage.getItem("notes") || "[]")
  );
  const [noteInput, setNoteInput] = useState<string>("");

  // Save user data + notes to localStorage
  useEffect(() => {
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [username, email, password, notes]);

  const handleClick = (val: User): void => {
    if (!val.username || !val.email || !val.password) {
      alert("All fields are required");
      return;
    }
    setUsername(val.username);
    setEmail(val.email);
    setPassword(val.password);
    alert("User created successfully!");
  };

  const Login = (): void => {
    if (!username || !email || !password) {
      alert("Please fill all fields before login");
      return;
    }
    navigate("/app");
  };

  const handleCreate = (): void => {
    if (!noteInput.trim()) return;
    setNotes((prev) => [...prev, noteInput]);
    console.log(notes);
    setNoteInput("");
  };
  //clear notes
  const clearNotes = () => {
    localStorage.removeItem("notes");
    setNotes([]);
    alert("All notes cleared!");
  };
  return (
    <AuthContext.Provider
      value={{
        username,
        email,
        password,
        notes,
        noteInput,
        setUsername,
        setEmail,
        setPassword,
        setNoteInput,
        handleClick,
        handleCreate,
        Login,
        setNotes,
        clearNotes,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider");
  return context;
};
