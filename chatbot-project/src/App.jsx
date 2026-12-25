import { useState ,useRef,useEffect} from 'react'
import {Chatbot} from 'supersimpledev'
import './App.css'
import Robotprofileimage from  './assets/robot.png'
import Userprofileimage from './assets/user.png'

  function ChatInput({  setChatMessages }) {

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


      function ChatMessage({ message, sender }) {

        return (
          <div className={sender==='user'?"chat-message-user"
          :"chat-message-robot"}>
            {sender === 'robot' && (
              <img src={Robotprofileimage} className="chat-message-profile" />
            )}
            <div className="chat-message-text">
            {message}
            </div>

            {sender === 'user' && (
              <img src={Userprofileimage}className="chat-message-profile" />
            )}
          </div>
        );
      }


      function ChatMessages({ chatMessages }) {
               const chatMessageRef= useRef(null);
              useEffect(()=>{
        const containerElem=chatMessageRef.current;
        if(containerElem)
        {
          containerElem.scrollTop=containerElem.scrollHeight;
        }
              },[chatMessages]);
        return (
          <div className="chat-messages-container"
          ref={chatMessageRef}>
            {chatMessages.map((chatMessage) => {

              return (
                <ChatMessage
                  message={chatMessage.message}
                  sender={chatMessage.sender}
                  key={chatMessage.id}
                />
              );

            })}
          </div>
        );
      }


 function App() {

        const [chatMessages, setChatMessages] = useState([
          {
            message: "hello chatbot",
            sender: "user",
            id: "ID1"
          },
          {
            message: "Hello! How can I help you?",
            sender: "robot",
            id: "ID2"
          }
        ]);

        return (
          <div className="app-container">
            <ChatInput
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />

            <ChatMessages
              chatMessages={chatMessages}
            />
          </div>
        );
      }
export default App
