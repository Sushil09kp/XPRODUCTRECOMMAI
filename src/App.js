import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ChatPage from "./pages/ChatPage";
import History from "./pages/History";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ChatPage />} />
        <Route path="/history" element={<History />} />
      </Route>
    </Routes>
  );
}