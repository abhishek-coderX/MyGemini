// import Chat from "./Chat.jsx";
// import { MyContext } from "./MyContext.jsx";
// import { useContext, useState, useEffect } from "react";

// function ChatWindow() {
//     const {
//         prompt,
//         setPrompt,
//         reply,
//         setReply,
//         currThreadId,
//         setPrevChats,
//         setNewChat,
//         sidebarCollapsed,
//         setSidebarCollapsed
//     } = useContext(MyContext);
    
//     const [loading, setLoading] = useState(false);
//     const [isOpen, setIsOpen] = useState(false);

//     const getReply = async () => {
//         if (!prompt.trim()) return;

//         const userMessage = { role: "user", content: prompt };
//         setPrevChats(prev => [...prev, userMessage]);
//         setLoading(true);
//         setNewChat(false);
//         const currentPrompt = prompt;
//         setPrompt("");

//         const options = {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 message: currentPrompt,
//                 threadId: currThreadId
//             })
//         };

//         try {
//             const response = await fetch("http://localhost:4000/api/chat", options);
//             const res = await response.json();
            
//             setReply(res.reply); 
            
//             const assistantMessage = { role: "assistant", content: res.reply };
//             setPrevChats(prev => [...prev, assistantMessage]);

//         } catch (err) {
//             console.error("Error:", err);
//             const errorMessage = { 
//                 role: "assistant", 
//                 content: "Sorry, something went wrong. Please try again." 
//             };
//             setPrevChats(prev => [...prev, errorMessage]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter' && !e.shiftKey) {
//             e.preventDefault();
//             getReply();
//         }
//     };

//     const handleProfileClick = () => {
//         setIsOpen(!isOpen);
//     };

//     const toggleSidebar = () => {
//         setSidebarCollapsed(!sidebarCollapsed);
//     };

//     return (
//         <div className="flex-1 flex flex-col h-full bg-white">
//             {/* Navbar */}
//             <div className="flex items-center justify-between px-6 py-4">
//                 <div className="flex items-center gap-3">
//                     {sidebarCollapsed && (
//                         <button
//                             onClick={toggleSidebar}
//                             className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//                             title="Expand sidebar"
//                         >
//                         </button>
//                     )}
                    
//                     <div className="flex items-center gap-2">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </div>
//                 </div>
                
//                 <div className="relative">
//                     <button
//                         onClick={handleProfileClick}
//                         className="w-9 h-9 rounded-full overflow-hidden hover:ring-2 hover:ring-gray-300 transition-all"
//                     >
//                         <img src="src/assets/user_icon.png" alt="Profile" className="w-full h-full object-cover" />
//                     </button>
                    
                    
//                 </div>
//             </div>

//             {/* Chat Area */}
//             <Chat />

//             {/* Loading Indicator */}
//             {loading && (
//                 <div className="flex justify-center py-4">
//                     <div className="flex space-x-1">
//                         <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
//                         <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
//                         <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
//                     </div>
//                 </div>
//             )}

//             {/* Input Area */}
//             <div className="p-8 border-t border-gray-200">
//                 <div className="max-w-4xl mx-auto">
//                     <div className="flex items-end gap-4 bg-gray-50 rounded-3xl px-6 py-4 border border-gray-200 focus-within:border-gray-300 focus-within:shadow-sm transition-all">
//                         <textarea
//                             placeholder="Enter a prompt here"
//                             value={prompt}
//                             onChange={(e) => setPrompt(e.target.value)}
//                             onKeyPress={handleKeyPress}
//                             className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 resize-none outline-none max-h-32"
//                             rows={1}
//                             style={{
//                                 minHeight: '24px',
//                                 height: 'auto'
//                             }}
//                             onInput={(e) => {
//                                 e.target.style.height = 'auto';
//                                 e.target.style.height = e.target.scrollHeight + 'px';
//                             }}
//                         />
//                         <div className="flex items-center gap-2">
//                             <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
//                                 <img src="src/assets/gallery_icon.png" alt="attach" className="w-5 h-5" />
//                             </button>
//                             <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
//                                 <img src="src/assets/mic_icon.png" alt="microphone" className="w-5 h-5" />
//                             </button>
//                             <button
//                                 onClick={getReply}
//                                 disabled={!prompt.trim() || loading}
//                                 className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-full transition-colors"
//                             >
//                                 <img src="src/assets/send_icon.png" alt="send" className="w-4 h-4 filter brightness-0 invert" />
//                             </button>
//                         </div>
//                     </div>
//                     <p className="text-xs text-gray-500 text-center mt-2">
//                         Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default ChatWindow;
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";

function ChatWindow() {
    const {
        prompt,
        setPrompt,
        reply,
        setReply,
        currThreadId,
        setPrevChats,
        setNewChat,
        sidebarCollapsed,
        setSidebarCollapsed,
        fetchAllThreads
    } = useContext(MyContext);
    
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const getReply = async () => {
        if (!prompt.trim()) return;

        const userMessage = { role: "user", content: prompt };
        setPrevChats(prev => [...prev, userMessage]);
        setLoading(true);
        setNewChat(false);
        const currentPrompt = prompt;
        setPrompt("");

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: currentPrompt,
                threadId: currThreadId
            })
        };

        try {
            const response = await fetch("http://localhost:4000/api/chat", options);
            const res = await response.json();
            
            if (res.reply) {
                setReply(res.reply); 
                
                const assistantMessage = { role: "assistant", content: res.reply };
                setPrevChats(prev => [...prev, assistantMessage]);
                
                // Refresh the threads list to update sidebar
                fetchAllThreads();
            } else {
                throw new Error(res.error || "No reply received");
            }

        } catch (err) {
            console.error("Error:", err);
            const errorMessage = { 
                role: "assistant", 
                content: "Sorry, something went wrong. Please try again." 
            };
            setPrevChats(prev => [...prev, errorMessage]);
            setReply("Sorry, something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            getReply();
        }
    };

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    };

    const toggleSidebar = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white">
            {/* Navbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                    {sidebarCollapsed && (
                        <button
                            onClick={toggleSidebar}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                            title="Expand sidebar"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    )}
                    
                    <div className="flex items-center gap-2">
                        <h2 className="text-lg sm:text-xl font-medium text-gray-800">Gemini</h2>
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
                
                <div className="relative">
                    <button
                        onClick={handleProfileClick}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden hover:ring-2 hover:ring-gray-300 transition-all bg-blue-500 flex items-center justify-center"
                    >
                        <span className="text-white font-medium text-sm">U</span>
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <Chat />

            {/* Loading Indicator */}
            {loading && (
                <div className="flex justify-center py-4">
                    <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="p-4 sm:p-6 lg:p-8 border-t border-gray-200">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-end gap-2 sm:gap-4 bg-gray-50 rounded-2xl sm:rounded-3xl px-4 sm:px-6 py-3 sm:py-4 border border-gray-200 focus-within:border-gray-300 focus-within:shadow-sm transition-all">
                        <textarea
                            placeholder="Enter a prompt here"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 resize-none outline-none max-h-32 text-sm sm:text-base"
                            rows={1}
                            style={{
                                minHeight: '24px',
                                height: 'auto'
                            }}
                            onInput={(e) => {
                                e.target.style.height = 'auto';
                                e.target.style.height = e.target.scrollHeight + 'px';
                            }}
                        />
                        <div className="flex items-center gap-1 sm:gap-2">
                            <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                </svg>
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded-full transition-colors hidden sm:block">
                                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                </svg>
                            </button>
                            <button
                                onClick={getReply}
                                disabled={!prompt.trim() || loading}
                                className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-full transition-colors"
                            >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-2 px-2">
                        Gemini may display inaccurate info, including about people, so double-check its responses.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ChatWindow;