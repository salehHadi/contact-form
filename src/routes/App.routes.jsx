import { Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import Form from "../components/form";
import SuccessfulPage from "../components/SuccessfulPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/form" element={<Form />} />
      <Route path="/submission-success" element={<SuccessfulPage />} />
    </Routes>
  );
}
