import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

type AuthState = {
  username: string;
  email: string;
  password: string;
  notes: string;
  setUsername: (val: string) => void;
  setNotes: (val: string) => void;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  handleClick: (val: User) => void;
  Login: () => void;
  handleCreate: () => void;
};

type User = {
  username: string;
  email: string;
  password: string;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();

  // Initialize from localStorage if data exists
  const [username, setUsername] = useState<string>(
    localStorage.getItem("username") || ""
  );
  const [email, setEmail] = useState<string>(
    localStorage.getItem("email") || ""
  );
  const [password, setPassword] = useState<string>(
    localStorage.getItem("password") || ""
  );
  const [notes, setNotes] = useState<string>("");

  // Save to localStorage whenever these states change
  useEffect(() => {
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
  }, [username, email, password]);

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
    const note: string[] = [];
    note.push(notes);
  };
  return (
    <AuthContext.Provider
      value={{
        username,
        email,
        password,
        setUsername,
        setEmail,
        setPassword,
        handleClick,
        Login,
        setNotes,
        notes,
        handleCreate,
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
