import "./ChatWindow.css";
import Chat from "./Chat.jsx"
import { MyContext } from "./MyContext.jsx";
import { useContext } from "react";


function ChatWindow(){
    const {prompt,setPrompt,reply,setReply,currThreadId}=useContext(MyContext);
    const getReply=async ()=>{
        console.log("Message:",prompt,"current ThreadId",currThreadId);
            const options={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    message:prompt,
                    threadId: currThreadId,
                })
            }
            try{
                   const response= await fetch("http://localhost:8080/api/chat",options);
                   const res= await response.json();
                   console.log(res);
            } catch(err){
                console.log(err);
            }
    }

    return(
        <div className="chatwindow">
            <div className="navbar">
                <span className="gptname">GPT <i><i className="fa-solid fa-arrow-down"></i></i></span>
                <div className="userIconDiv">
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            <Chat></Chat>
            <div className="chatInput">
                <div className="inputBox">
                    <input placeholder="Ask Anything"  value={prompt} onChange={(e)=>setPrompt(e.target.value)}/>
                    
                    
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">
                    GPT Can makes Mistakes check important info.See Cookie Preference.
                </p>
                <div></div>

            </div>
            
        </div>
    )
}
export default ChatWindow;