import { useAuth } from "../context";

const Login = () => {
  const {
    username,
    email,
    password,
    setUsername,
    setEmail,
    setPassword,
    Login,
  } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Login</h1>
      <div className="w-80 flex flex-col gap-4">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 border rounded"
        />
        <button
          onClick={Login}
          className="bg-blue-500 text-white p-3 rounded font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
