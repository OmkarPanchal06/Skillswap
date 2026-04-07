import { Routes, Route } from "react-router-dom";
import Navbar       from "./components/Navbar";
import Home         from "./pages/Home";
import UsersPage    from "./pages/UsersPage";
import MatchesPage  from "./pages/MatchesPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />}         />
        <Route path="/users"    element={<UsersPage />}    />
        <Route path="/matches"  element={<MatchesPage />}  />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}
