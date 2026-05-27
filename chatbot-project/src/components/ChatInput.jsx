import {useState} from 'react'
import {Chatbot} from 'supersimpledev'
import './ChatInput.css'


export function ChatInput({ chatMessages, setMessages }){

          const [inputtext, setInputText] = useState("");

          function saveInput(event){
            setInputText(event.target.value);
          }


          function sendMessage(){
          
           const chatMessage =   [...chatMessages,
                { sender: "user", message: inputtext, id: Crypto.randomUUID }] ;
            
           setMessages(chatMessage);

           const botResponse = Chatbot.getResponse(inputtext);
           console.log(botResponse);

           setMessages([
                ...chatMessage,
                { sender: "bot", message: botResponse, id: Crypto.randomUUID }
            ]
           );

           setInputText("");
         
        }

        
                  return (
                     <div className="chat-input-container">
                        <input type="text" className="chat-input" onChange={saveInput} value={inputtext} placeholder="Send a message to chatbot..." size="50" />
                        <button className="send-button" onClick={sendMessage}>Send</button>
                      </div>
                  )
}
        