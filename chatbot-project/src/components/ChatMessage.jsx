
import {Chatbot} from 'supersimpledev'
import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.png'
import './ChatMessage.css'


export function ChatMessage({sender, message}){

          const classNameChatMessage= sender === "bot" ? "chat-message-bot" : "chat-message-user";
          return (
            <div className={classNameChatMessage}>
              { sender === "bot" && 
                  (<img src={RobotProfileImage} className="chat-message-avatar" /> ) 
              }
              <div className="chat-message-text">

                <p>{message}</p>

              </div>
              { sender === "user" && 
                  (<img src={UserProfileImage} className="chat-message-avatar"/> ) 
              }
            </div>
          )
        }
