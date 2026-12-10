
import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
  ]);

  function addMessage() {
    if (message.trim() === "") {
      return;
    }

    setMessages([...messages, message]);
    setMessage("");
  }

  function deleteMessage(index) {
    const newMessages = messages.filter(
      (item, i) => i !== index
    );

    setMessages(newMessages);
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>

        <button
          className="submit-message-button"
          onClick={addMessage}
        >
          Submit
        </button>
      </div>

      <div className="board">
        {messages.map((item, index) => (
          <div className="message" key={index}>
            <h1>{item}</h1>

            <button
              className="delete-button"
              onClick={() => deleteMessage(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
