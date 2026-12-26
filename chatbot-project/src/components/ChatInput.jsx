
import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';



export function ChatInput({  setChatMessages }) {

        const [inputText, setInputText] = useState('');

        function saveInputText(event) {
          setInputText(event.target.value);
        }

        function sendMessage() {

          if (!inputText.trim()) {
            return;
          }

          // Add user message
          setChatMessages(previousMessages => [
            ...previousMessages,
            {
              message: inputText,
              sender: 'user',
              id: crypto.randomUUID()
            }
          ]);

          // Get chatbot response
          const response = Chatbot.getResponse(inputText);

          // Clear input field
          setInputText('');

          // Add robot response
          setChatMessages(previousMessages => [
            ...previousMessages,
            {
              message: response,
              sender: 'robot',
              id: crypto.randomUUID()
            }
          ]);
        }

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message to ChatBot"
              size="30"
              onChange={saveInputText}
              value={inputText}
              className="chat-input"
            />

            <button onClick={sendMessage} className="send-button">Send</button>
          </div>
        );
      }