import { useState } from "react";
import { useChat } from "../context/ChatContext";
import StarRating from "./StarRating";
import FeedbackModal from "./FeedbackModal";
import botIcon from "../assets/bot.png";
import personIcon from "../assets/person.png";

export default function MessageItem({ message, readOnly = false }) {
  const { updateMessage } = useChat();
  const [modal, setModal] = useState(false);
  const isBot = message.sender === "bot";
  const showRate = isBot && (message.liked === true || message.rating > 0);

  return (
    <div className={`msg ${isBot ? "bot" : "user"}`}>
      <img src={isBot ? botIcon : personIcon} alt="" className="avatar" />
      <div className="msgBody">
        <strong>{isBot ? "Product Recommendation AI" : "You"}</strong>
        <p className="msgText">{message.text}</p>
        <div className="msgMeta">
          <span className="time">{message.time}</span>
          {isBot && !readOnly && (
            <span className="thumbs">
              <button
                type="button"
                aria-label="Thumbs up"
                className={message.liked === true ? "active" : ""}
                onClick={() => updateMessage(message.id, { liked: true })}
              >
                👍
              </button>
              <button
                type="button"
                aria-label="Thumbs down"
                className={message.liked === false ? "active" : ""}
                onClick={() => setModal(true)}
              >
                👎
              </button>
            </span>
          )}
        </div>

        {showRate && (
          <div className="rate">
            <span>Rate this response:</span>
            <StarRating
              value={message.rating}
              onChange={
                readOnly ? undefined : (n) => updateMessage(message.id, { rating: n, liked: true })
              }
            />
          </div>
        )}
        {isBot && message.feedback && <p className="fbText">Feedback: {message.feedback}</p>}
      </div>

      {modal && (
        <FeedbackModal
          initial={message.feedback}
          onClose={() => setModal(false)}
          onSubmit={(t) => {
            updateMessage(message.id, { feedback: t, liked: false });
            setModal(false);
          }}
        />
      )}
    </div>
  );
}