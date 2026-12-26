import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import './App.css'
import  ChatMessages from './components/ChatMessages';//Default export of chatmessages Component

 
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
