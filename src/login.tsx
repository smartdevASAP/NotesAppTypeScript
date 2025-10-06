import { useEffect } from "react";
import { useAuth } from "./context";
function Login() {
  const {
    username,
    setUsername,
    email,
    setEmail,
    password,
    setPassword,
    handleClick,
    Login,
  } = useAuth();

  //mounting the component;
  useEffect(() => {
    setUsername("");
    setEmail("");
    setPassword("");
  }, []);
  return (
    <div className="w-[50vw] mx-auto">
      <p>username</p>
      <input
        onChange={(e) => setUsername(e.target.value)}
        value={username}
        type="text"
        className="p-3 border-1 border-gray-200 rounded-sm"
      />
      <p>email</p>
      <input
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="text"
        className="p-3 border-1 border-gray-200 rounded-sm"
      />
      <p>password</p>
      <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="text"
        className="p-3 border-1 border-gray-200 rounded-sm"
      />{" "}
      <br />
      <div className="flex justify-center items-center">
        <button
          onClick={() => handleClick({ username, email, password })}
          className="bg-blue-500 p-3 rounded-sm text-white font-bold"
        >
          save
        </button>
        <button
          onClick={() => Login()}
          className="bg-green-500 p-3 rounded-sm text-white font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
