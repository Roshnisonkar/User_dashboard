import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Users from "../pages/UsersPage";
import UserDetails from "../pages/UserDetails";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/users" />}
        />

        <Route
          path="/users"
          element={<Users />}
        />

        <Route
          path="/user/:id"
          element={<UserDetails />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;