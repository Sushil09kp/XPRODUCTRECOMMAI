import { useState } from "react";
import { useChat } from "../context/ChatContext";
import MessageItem from "../components/MessageItem";
import StarRating from "../components/StarRating";

export default function History() {
  const { conversations } = useChat();
  const [filter, setFilter] = useState("all");

  const list = conversations.filter((c) => filter === "all" || c.rating === Number(filter));
  const today = new Date().toDateString();
  const label = (c) =>
    new Date(c.savedAt).toDateString() === today
      ? "Today's chats"
      : new Date(c.savedAt).toLocaleDateString();

  const groups = list.reduce((acc, c) => {
    const l = label(c);
    (acc[l] = acc[l] || []).push(c);
    return acc;
  }, {});

  return (
    <div className="historyPage">
      <h2 className="histTitle">Previous Suggestions</h2>
      <label className="filter">
        Filter by rating
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Ratings</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n} {n === 1 ? "Star" : "Stars"}</option>
          ))}
        </select>
      </label>

      {list.length === 0 && <p>No saved conversations yet.</p>}

      {Object.entries(groups).map(([l, items]) => (
        <section key={l}>
          <h4>{l}</h4>
          {items.map((c) => (
            <div className="convo" key={c.id}>
              {c.messages.map((m) => (
                <MessageItem key={m.id} message={m} readOnly />
              ))}
              <div className="convoFooter">
                <span>Overall rating:</span>
                <StarRating value={c.rating} />
                {c.feedback && <p>Feedback: {c.feedback}</p>}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}