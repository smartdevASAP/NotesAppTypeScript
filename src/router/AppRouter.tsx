import { Routes, Route } from "react-router-dom";

import Login from "../pages/login";
// import DashboardLayout from "../layouts/DashboardLayout";
import DashboardLayout from "../layouts/DashboardLayout";
// import Home from "../pages/Dashboard/Home";
import Home from "../pages/Dashboard/home";
// import Notes from "../pages/Dashboard/Notes";
import Notes from "../pages/Dashboard/Notes";
// import Profile from "../pages/Dashboard/Profile";
// import Profile from "../profile";
//import Settings from "../pages/Dashboard/Settings";
// import { useAuth } from "../context/AuthContext";
import { useAuth } from "../context";

const AppRouter = () => {
  const { username } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      {username ? (
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="notes" element={<Notes />} />
          {/* <Route path="profile" element={<Profile />} /> */}
          <Route path="settings" element={<Settings />} />
        </Route>
      ) : (
        <Route path="*" element={<Login />} />
      )}
    </Routes>
  );
};

export default AppRouter;
