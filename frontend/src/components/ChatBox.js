import Message from "./Message";
import { useEffect, useRef } from "react";


export default function ChatBox({ messages }) {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  return (
    <div className="chat-box">
      {messages.map((msg, i) => (
        <Message key={i} type={msg.type} text={msg.text} />
      ))}
      <div ref={chatEndRef} />
    </div>
  );
}