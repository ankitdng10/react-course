import { useState } from 'react'
import {Chatbot} from 'supersimpledev'
import RobotProfileImage from './assets/robot.png'
import UserProfileImage from './assets/user.png'

import { ChatInput } from './components/ChatInput'
import { ChatMessage } from './components/ChatMessage'
import  ChatMessages  from './components/ChatMessages'

import './App.css'
     

function App() {

         const [messages, setMessages] = useState(
          [
          { sender: "user", message: "Hello, how can I help you today?", id: 1 },
          { sender: "bot", message: "I'm looking for information about React.", id: 2 }


        ]
        );

        

         return (
                      <div className="app-container">
                          
                          <ChatMessages
                             chatMessages={messages} 
                          />
                          
                          <ChatInput 
                              chatMessages={messages} setMessages={setMessages} 
                          />
                      </div>
          );

      } 

export default App
