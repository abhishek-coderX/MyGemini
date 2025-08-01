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


import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
    const {
        currThreadId,
        setCurrThreadId,
        setNewChat,
        setPrevChats,
        setReply,
        allThreads,
        setAllThreads,
        sidebarCollapsed,
        setSidebarCollapsed,
        fetchAllThreads
    } = useContext(MyContext);

    useEffect(() => {
        fetchAllThreads();
    }, []);

    const handleNewChat = () => {
        const newThreadId = uuidv1();
        setCurrThreadId(newThreadId);
        setNewChat(true);
        setPrevChats([]);
        setReply(null);
    };

    const handleThreadClick = async (threadId) => {
        try {
            const response = await fetch(`http://localhost:4000/api/thread/${threadId}`);
            const messages = await response.json();
            
            setCurrThreadId(threadId);
            setPrevChats(messages);
            setNewChat(false);
            setReply(null);
        } catch (err) {
            console.error("Failed to load thread:", err);
        }
    };

    const handleDeleteThread = async (threadId, e) => {
        e.stopPropagation(); // Prevent thread click when deleting
        
        try {
            const response = await fetch(`http://localhost:4000/api/thread/${threadId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                // Remove thread from local state
                setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));
                
                // If deleted thread was current, start new chat
                if (threadId === currThreadId) {
                    handleNewChat();
                }
            }
        } catch (err) {
            console.error("Failed to delete thread:", err);
        }
    };

    const toggleSidebar = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    if (sidebarCollapsed) {
        return (
            <div className="w-16 bg-gray-50 border-r border-gray-200 flex flex-col items-center py-4">
                <button
                    onClick={toggleSidebar}
                    className="p-3 hover:bg-gray-100 rounded-lg transition-colors mb-4"
                    title="Expand sidebar"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <button
                    onClick={handleNewChat}
                    className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
                    title="New chat"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
        );
    }

    return (
        <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium text-gray-800">Chats</h2>
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Collapse sidebar"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                        </svg>
                    </button>
                </div>
                
                <button
                    onClick={handleNewChat}
                    className="w-full flex items-center gap-3 px-4 py-3 bg-white hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors"
                >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-gray-700 font-medium">New chat</span>
                </button>
            </div>

            {/* Recent Chats */}
            <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-2">
                    {allThreads.map((thread) => (
                        <div
                            key={thread._id}
                            onClick={() => handleThreadClick(thread.threadId)}
                            className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                                thread.threadId === currThreadId 
                                    ? 'bg-blue-100 border border-blue-200' 
                                    : 'hover:bg-gray-100'
                            }`}
                        >
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-800 truncate">
                                    {thread.title}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(thread.updatedAt).toLocaleDateString()}
                                </p>
                            </div>
                            
                            <button
                                onClick={(e) => handleDeleteThread(thread.threadId, e)}
                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition-all"
                                title="Delete chat"
                            >
                                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 text-center">
                    <p>Made with ❤️ using Gemini API</p>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;