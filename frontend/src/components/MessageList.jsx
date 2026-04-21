import { useEffect, useRef } from "react";

function MessageList({ messages, currentUser }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="message-list">
      {messages.map((msg, index) => {
        const isMe = msg.username === currentUser;

        return (
          <div
            key={index}
            className={`message ${isMe ? "me" : "other"}`}
          >
            <span className="user">{msg.username}</span>
            <p>{msg.content}</p>
          </div>
        );
      })}
      <div ref={bottomRef}></div>
    </div>
  );
}

export default MessageList;