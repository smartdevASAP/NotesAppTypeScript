// import Login from "./login";
// import { Route, Routes } from "react-router-dom";
// import Index from "./index";
// import Profile from "./profile";
// import Create from "./create";
// function App() {
//   return (
//     <div>
//       <Routes>
//         <Route path="/" element={<Login />}></Route>
//         <Route path="/app" element={<Index />}></Route>
//         <Route path="/profile" element={<Profile />}></Route>
//         <Route path="/create" element={<Create />}></Route>
//       </Routes>
//     </div>
//   );
// }

// export default App;
import AppRouter from "./router/AppRouter";

function App() {
  return <AppRouter />;
}

export default App;
