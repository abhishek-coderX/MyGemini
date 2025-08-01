// import Sidebar from "./components/Sidebar.jsx";
// import ChatWindow from "./components/ChatWindow.jsx";
// import { MyContext } from "./components/MyContext.jsx";
// import { useState } from 'react';
// import { v1 as uuidv1 } from "uuid";

// function App() {
//   const [prompt, setPrompt] = useState("");
//   const [reply, setReply] = useState(null);
//   const [currThreadId, setCurrThreadId] = useState(uuidv1());
//   const [prevChats, setPrevChats] = useState([]);
//   const [newChat, setNewChat] = useState(true);
//   const [allThreads, setAllThreads] = useState([]);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const providerValues = {
//     prompt, setPrompt,
//     reply, setReply,
//     currThreadId, setCurrThreadId,
//     newChat, setNewChat,
//     prevChats, setPrevChats,
//     allThreads, setAllThreads,
//     sidebarCollapsed, setSidebarCollapsed
//   };

//   return (
//     <div className='flex h-screen bg-white'>
//       <MyContext.Provider value={providerValues}>
//         <Sidebar />
//         <ChatWindow />
//       </MyContext.Provider>
//     </div>
//   )
// }

// export default App;


import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import { MyContext } from "./components/MyContext.jsx";
import { useState, useEffect } from 'react';
import { v1 as uuidv1 } from "uuid";

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Fetch all threads on app load
  useEffect(() => {
    fetchAllThreads();
  }, []);

  const fetchAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/thread");
      const threads = await response.json();
      setAllThreads(threads);
    } catch (err) {
      console.error("Failed to fetch threads:", err);
    }
  };

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats,
    allThreads, setAllThreads,
    sidebarCollapsed, setSidebarCollapsed,
    fetchAllThreads
  };

  return (
    <div className='flex h-screen bg-white'>
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <ChatWindow />
      </MyContext.Provider>
    </div>
  )
}

export default App;