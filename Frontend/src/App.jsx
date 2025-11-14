import './App.css'
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import { MyContext } from './MyContext.jsx';
import { useState } from 'react';
import {v1 as uuidv1} from "uuid";

  function App() {
    const [prompt,setPrompt]=useState("");
    const [reply,setReply]=useState(null);
    const [currThreadId,setcurrThreadId]=useState(uuidv1());
    
    
    const providervalues={
      prompt,setPrompt,
      reply,setReply,
      currThreadId,setcurrThreadId,
    };//Passing down values
  return (
    <div className='app'>
      <MyContext.Provider value={providervalues}>
        <Sidebar></Sidebar>
          <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}

export default App
