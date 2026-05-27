import {  useRef, useEffect } from 'react'
import {Chatbot} from 'supersimpledev'
import { ChatMessage } from './ChatMessage'
import './ChatMessages.css'

function ChatMessages({ chatMessages }){
        const chatMessagesEndRef = useRef(null);

        useEffect(() =>{
          const chatMessagesEnd = chatMessagesEndRef.current;
          if(chatMessagesEnd){

            chatMessagesEnd.scrollTop= chatMessagesEnd.scrollHeight;

          }
        }, [chatMessages])
       
       
         return (
                      <div className="chat-messages-container" ref={chatMessagesEndRef}>
                          
                          {chatMessages.map((message) =>{
                            return(
                              <ChatMessage  sender={message.sender} message={message.message} key={message.id} />         )
                          })}
                      </div>
          );

      }

export default ChatMessages