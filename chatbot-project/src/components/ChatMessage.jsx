import Robotprofileimage from  '../assets/robot.png';
import Userprofileimage from '../assets/user.png';
import './ChatMessage.css';


export function ChatMessage({ message, sender }) {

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
