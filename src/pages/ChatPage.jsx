import { useEffect, useRef, useState } from "react";
import { useChat } from "../context/ChatContext";
import MessageItem from "../components/MessageItem";
import StarRating from "../components/StarRating";
import botIcon from "../assets/bot.png";

const QUICK = ["Jeans", "Smartphone", "Laptop", "T-Shirt"];

export default function ChatPage() {
  const { chat, sendMessage, saveConversation, updateChat } = useChat();
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const endRef = useRef(null);
  const hasMessages = chat.messages.length > 0;

  useEffect(() => {
    if (endRef.current && endRef.current.scrollIntoView) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chat.messages.length]);

  // naya chat shuru ho to input aur "sent" reset
  useEffect(() => {
    setText("");
    setSent(false);
  }, [chat.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  return (
    <div className="chatPage">
      <div className="messages">
        {!hasMessages ? (
          <div className="hero">
            <h2>Hi, Please tell me what you want?</h2>
            <img src={botIcon} alt="Bot" className="heroBot" />
          </div>
        ) : (
          chat.messages.map((m) => <MessageItem key={m.id} message={m} />)
        )}

        {chat.done && (
          <div className="endCard">
            <p className="endTitle">How was this conversation?</p>
            <StarRating value={chat.rating} onChange={(n) => updateChat({ rating: n })} />
            <textarea
              rows={2}
              placeholder="Share your feedback (optional)"
              value={chat.feedback}
              onChange={(e) => updateChat({ feedback: e.target.value })}
            />
            <button
              type="button"
              className="submitFb"
              onClick={() => {
                saveConversation();
                setSent(true);
              }}
            >
              Submit feedback
            </button>
            {sent && <span className="thanks">Thanks! Saved to Previous Suggestions ✓</span>}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {!hasMessages && (
        <div className="cards">
          {QUICK.map((q) => (
            <button type="button" key={q} className="card" onClick={() => sendMessage(q)}>
              <strong>{q}</strong>
              <span>Get immediate AI generated response</span>
            </button>
          ))}
        </div>
      )}

      <form className="inputBar" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Please tell me about your query!"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="askBtn">Ask</button>
        <button type="button" className="saveBtn" disabled={!hasMessages} onClick={saveConversation}>
          Save
        </button>
      </form>
    </div>
  );
}