import { createContext, useContext, useEffect, useState } from "react";
import sampleData from "../aiData/sampleData.json";
import productData from "../aiData/sampleProductData.json";

const ChatContext = createContext(null);
export const useChat = () => useContext(ChatContext);

const FALLBACK = "Sorry, I did not understand your query!";
const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const nowTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const emptyChat = () => ({
  id: Date.now(),
  messages: [],
  product: null,
  done: false,
  rating: 0,
  feedback: "",
});

const read = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v === null || v === undefined ? fallback : v;
  } catch (e) {
    return fallback;
  }
};

function findProduct(text) {
  const c = clean(text);
  return sampleData.find((p) => c.includes(clean(p.question)));
}

function parseRange(text) {
  const m = text.match(/(\d+)\s*(?:-|–|to)\s*(\d+)/i);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

// user ke text ke hisaab se bot ke replies nikalta hai
function getReplies(text, current) {
  const found = findProduct(text);
  const range = parseRange(text);
  const active = found ? found.question : current;

  if (active && range) {
    const key = `${active} ${range[0]} - ${range[1]}`.toLowerCase();
    const hit = productData.find((d) => d.question.toLowerCase() === key);
    if (hit) return { replies: hit.response, product: null, done: true };
    return { replies: [FALLBACK], product: active, done: false };
  }
  if (found) {
    return { replies: [found.response], product: found.question, done: false };
  }
  return { replies: [FALLBACK], product: current, done: false };
}

// overall rating ho to wahi, nahi to responses ke ratings ka average
export function chatRating(chat) {
  if (chat.rating > 0) return chat.rating;
  const rated = chat.messages.filter((m) => m.rating > 0);
  if (!rated.length) return 0;
  return Math.round(rated.reduce((s, m) => s + m.rating, 0) / rated.length);
}

export function ChatProvider({ children }) {
  const [chat, setChat] = useState(() => read("currentChat", null) || emptyChat());
  const [conversations, setConversations] = useState(() => read("conversations", []));
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("currentChat", JSON.stringify(chat));
  }, [chat]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const sendMessage = (text) => {
    const t = text.trim();
    if (!t) return;
    setChat((prev) => {
      const { replies, product, done } = getReplies(t, prev.product);
      const stamp = Date.now();
      const userMsg = { id: `${stamp}-u`, sender: "user", text: t, time: nowTime() };
      const botMsgs = replies.map((r, i) => ({
        id: `${stamp}-b${i}`,
        sender: "bot",
        text: r,
        time: nowTime(),
        liked: null,
        rating: 0,
        feedback: "",
      }));
      return {
        ...prev,
        messages: [...prev.messages, userMsg, ...botMsgs],
        product,
        done: done || prev.done,
      };
    });
  };

  const updateMessage = (id, patch) =>
    setChat((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));

  const updateChat = (patch) => setChat((prev) => ({ ...prev, ...patch }));

  const saveConversation = () => {
    if (!chat.messages.length) return;
    const convo = { ...chat, rating: chatRating(chat), savedAt: Date.now() };
    const next = [convo, ...conversations.filter((c) => c.id !== chat.id)];
    setConversations(next);
    localStorage.setItem("conversations", JSON.stringify(next));
  };

  const startNewChat = () => {
    saveConversation();
    setChat(emptyChat());
  };

  return (
    <ChatContext.Provider
      value={{
        chat,
        conversations,
        theme,
        toggleTheme,
        sendMessage,
        updateMessage,
        updateChat,
        saveConversation,
        startNewChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}