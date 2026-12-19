import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useChat } from "../../context/ChatContext";
import newChatIcon from "../../assets/newchat.png";
import editIcon from "../../assets/edit.png";

export default function Layout() {
  const { theme, toggleTheme, startNewChat } = useChat();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="app">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <Link
          to="/"
          className="newChat"
          onClick={() => {
            startNewChat();
            close();
          }}
        >
          <img src={newChatIcon} alt="" className="ncIcon" />
          <span>Want new suggestion?</span>
          <img src={editIcon} alt="" className="editIcon" />
        </Link>
        <Link to="/history" className="prevBtn" onClick={close}>
          Previous Suggestions
        </Link>
      </aside>
      {open && <div className="backdrop" onClick={close} />}

      <div className="main">
        <header className="topbar">
          <button type="button" className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            ☰
          </button>
          <h1>Product Recommendation AI</h1>
          <button type="button" className="themeBtn" onClick={toggleTheme}>
            <span>{theme === "light" ? "Light" : "Dark"}</span>
            {theme === "light" ? "☀" : "🌙"}
          </button>
        </header>
        <Outlet />
      </div>
    </div>
  );
}