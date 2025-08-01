// import React, { useContext, useState, useEffect } from "react";
// import { MyContext } from "./MyContext";

// function Chat() {
//     const { newChat, prevChats, reply } = useContext(MyContext);
//     const [latestReply, setLatestReply] = useState(null);

//     useEffect(() => {
//         if (reply === null) {
//             setLatestReply(null);
//             return;
//         }

//         if (!prevChats?.length) return;

//         const content = reply.split(" ");
//         let idx = 0;
//         const interval = setInterval(() => {
//             setLatestReply(content.slice(0, idx + 1).join(" "));
//             idx++;
//             if (idx >= content.length) clearInterval(interval);
//         }, 40);

//         return () => clearInterval(interval);
//     }, [prevChats, reply]);

//     const formatMessage = (content) => {
//         return content.split('\n').map((line, index) => (
//             <React.Fragment key={index}>
//                 {line}
//                 {index < content.split('\n').length - 1 && <br />}
//             </React.Fragment>
//         ));
//     };

//     const suggestionCards = [
//         {
//             title: "Suggest beautiful places to see on an upcoming road trip",
//             icon: "🗺️"
//         },
//         {
//             title: "Briefly summarize this concept: urban planning",
//             icon: "💡"
//         },
//         {
//             title: "Brainstorm team bonding activities for our work retreat",
//             icon: "💬"
//         },
//         {
//             title: "Tell me about React.js and React native",
//             icon: "</>"
//         }
//     ];

//     if (newChat) {
//         return (
//             <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
//                 {/* Main greeting */}
//                 <div className="text-center mb-12">
//                     <h1 className="text-9xl font-normal mb-4">
//                         <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
//                             Hello,
//                         </span>
//                         <span className="text-gray-600 ml-2">Dev.</span>
//                     </h1>
//                     <p className="text-2xl text-gray-500 font-light">How can I help you today?</p>
//                 </div>

//                 {/* Suggestion cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 max-w-4xl w-full">
//                     {suggestionCards.map((card, index) => (
//                         <div
//                             key={index}
//                             className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-4 cursor-pointer transition-all duration-200 hover:shadow-md group"
//                         >
//                             <p className="text-gray-700 text-sm mb-10 leading-relaxed">{card.title}</p>
//                             <div className="flex flex-col items-end">
//                                 <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
//                                     <span className="text-gray-600">{card.icon}</span>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

                
//             </div>
//         );
//     }

//     // Chat messages view
//     return (
//         <div className="flex-1 overflow-y-auto px-4 py-6">
//             <div className="max-w-4xl mx-auto space-y-6">
//                 {prevChats?.slice(0, -1).map((chat, idx) => (
//                     <div key={idx} className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}>
//                         <div className={`max-w-3xl ${
//                             chat.role === "user" 
//                                 ? "bg-blue-600 text-white rounded-2xl px-4 py-3" 
//                                 : "bg-gray-100 text-gray-800 rounded-2xl px-4 py-3"
//                         }`}>
//                             <div className="whitespace-pre-wrap">
//                                 {formatMessage(chat.content)}
//                             </div>
//                         </div>
//                     </div>
//                 ))}

//                 {prevChats.length > 0 && (
//                     <div className="flex justify-start">
//                         <div className="max-w-3xl bg-gray-100 text-gray-800 rounded-2xl px-4 py-3">
//                             <div className="whitespace-pre-wrap">
//                                 {latestReply === null 
//                                     ? formatMessage(prevChats[prevChats.length - 1].content)
//                                     : formatMessage(latestReply)
//                                 }
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Chat;import React, { useContext, useState, useEffect, useRef } from "react";
import React from "react";
import { useContext, useState, useEffect, useRef } from "react";
import { MyContext } from "./MyContext";

function Chat() {
    const { newChat, prevChats, reply, setPrompt } = useContext(MyContext);
    const [latestReply, setLatestReply] = useState(null);
    const messagesEndRef = useRef(null);

    // Auto scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [prevChats, latestReply]);

    useEffect(() => {
        if (reply === null) {
            setLatestReply(null);
            return;
        }

        if (!prevChats?.length) return;

        const content = reply.split(" ");
        let idx = 0;
        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx + 1).join(" "));
            idx++;
            if (idx >= content.length) clearInterval(interval);
        }, 40);

        return () => clearInterval(interval);
    }, [prevChats, reply]);

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    const formatMessage = (content) => {
        // Handle code blocks first
        const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g;
        const parts = [];
        let lastIndex = 0;
        let match;

        while ((match = codeBlockRegex.exec(content)) !== null) {
            // Add text before code block
            if (match.index > lastIndex) {
                parts.push({
                    type: 'text',
                    content: content.slice(lastIndex, match.index)
                });
            }
            
            // Add code block
            parts.push({
                type: 'codeblock',
                language: match[1] || 'text',
                content: match[2].trim()
            });
            
            lastIndex = match.index + match[0].length;
        }
        
        // Add remaining text
        if (lastIndex < content.length) {
            parts.push({
                type: 'text',
                content: content.slice(lastIndex)
            });
        }
        
        // If no code blocks found, treat as single text part
        if (parts.length === 0) {
            parts.push({
                type: 'text',
                content: content
            });
        }

        return (
            <div className="space-y-3">
                {parts.map((part, partIndex) => {
                    if (part.type === 'codeblock') {
                        return (
                            <div key={partIndex} className="my-4">
                                <div className="bg-gray-900 text-gray-100 rounded-lg overflow-hidden shadow-lg">
                                    <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                                        <span className="text-xs text-gray-300 font-medium uppercase tracking-wide">
                                            {part.language}
                                        </span>
                                        <button 
                                            onClick={() => copyToClipboard(part.content)}
                                            className="text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-gray-700"
                                        >
                                            Copy
                                        </button>
                                    </div>
                                    <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
                                        <code className="font-mono">{part.content}</code>
                                    </pre>
                                </div>
                            </div>
                        );
                    } else {
                        return (
                            <div key={partIndex} className="prose prose-sm max-w-none">
                                {formatTextContent(part.content)}
                            </div>
                        );
                    }
                })}
            </div>
        );
    };

    const formatTextContent = (content) => {
        const lines = content.split('\n');
        return lines.map((line, index) => {
            // Skip empty lines
            if (!line.trim()) {
                return <div key={index} className="h-3"></div>;
            }

            // Headers
            if (line.startsWith('### ')) {
                return (
                    <h3 key={index} className="text-lg font-semibold text-gray-800 mt-6 mb-3 border-b border-gray-200 pb-1">
                        {line.replace('### ', '')}
                    </h3>
                );
            } else if (line.startsWith('## ')) {
                return (
                    <h2 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3 border-b-2 border-gray-300 pb-2">
                        {line.replace('## ', '')}
                    </h2>
                );
            } else if (line.startsWith('# ')) {
                return (
                    <h1 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-4 border-b-2 border-blue-500 pb-2">
                        {line.replace('# ', '')}
                    </h1>
                );
            }
            // Lists
            else if (line.match(/^[\s]*[-*+]\s/)) {
                return (
                    <div key={index} className="flex items-start ml-4 mb-2">
                        <span className="text-blue-500 mr-2 mt-1">•</span>
                        <span className="flex-1">{formatInlineElements(line.replace(/^[\s]*[-*+]\s/, ''))}</span>
                    </div>
                );
            }
            // Numbered lists
            else if (line.match(/^[\s]*\d+\.\s/)) {
                const number = line.match(/^[\s]*(\d+)\./)[1];
                return (
                    <div key={index} className="flex items-start ml-4 mb-2">
                        <span className="text-blue-600 font-medium mr-3 mt-0.5 min-w-[20px]">{number}.</span>
                        <span className="flex-1">{formatInlineElements(line.replace(/^[\s]*\d+\.\s/, ''))}</span>
                    </div>
                );
            }
            // Blockquotes
            else if (line.startsWith('> ')) {
                return (
                    <blockquote key={index} className="border-l-4 border-blue-400 pl-4 py-2 my-4 bg-blue-50 italic text-gray-700">
                        {formatInlineElements(line.replace('> ', ''))}
                    </blockquote>
                );
            }
            // Regular paragraphs
            else {
                return (
                    <p key={index} className="mb-3 leading-relaxed text-gray-800">
                        {formatInlineElements(line)}
                    </p>
                );
            }
        });
    };

    const formatInlineElements = (text) => {
        // Handle inline code first
        let formatted = text.replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm font-mono font-semibold">$1</code>');
        
        // Bold text
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>');
        
        // Italic text
        formatted = formatted.replace(/\*(.*?)\*/g, '<em class="italic text-gray-700">$1</em>');
        
        // Links (basic)
        formatted = formatted.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer">$1</a>');

        return <span dangerouslySetInnerHTML={{ __html: formatted }}></span>;
    };

    const suggestionCards = [
        {
            title: "Suggest beautiful places to see on an upcoming road trip",
            icon: "🗺️"
        },
        {
            title: "Briefly summarize this concept: urban planning",
            icon: "💡"
        },
        {
            title: "Brainstorm team bonding activities for our work retreat",
            icon: "💬"
        },
        {
            title: "Tell me about React.js and React native",
            icon: "</>"
        }
    ];

    const handleSuggestionClick = (suggestionTitle) => {
        setPrompt(suggestionTitle);
    };

    if (newChat) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8">
                {/* Main greeting */}
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-normal mb-4">
                        <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            Hello,
                        </span>
                        <span className="text-gray-600 ml-2">Dev.</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-500 font-light">How can I help you today?</p>
                </div>

                {/* Suggestion cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16 max-w-6xl w-full">
                    {suggestionCards.map((card, index) => (
                        <div
                            key={index}
                            onClick={() => handleSuggestionClick(card.title)}
                            className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-4 cursor-pointer transition-all duration-200 hover:shadow-md group"
                        >
                            <p className="text-gray-700 text-sm mb-8 sm:mb-10 leading-relaxed">{card.title}</p>
                            <div className="flex flex-col items-end">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                                    <span className="text-gray-600">{card.icon}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Chat messages view
    return (
        <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-4 sm:py-6">
            <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
                {prevChats?.map((chat, idx) => {
                    // Don't show the last message separately if it's still being typed
                    if (idx === prevChats.length - 1 && chat.role === "assistant" && latestReply !== null) {
                        return null;
                    }
                    
                    return (
                        <div key={idx} className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[90%] sm:max-w-3xl ${
                                chat.role === "user" 
                                    ? "bg-blue-600 text-white rounded-2xl px-3 sm:px-4 py-2 sm:py-3" 
                                    : "bg-gray-100 text-gray-800 rounded-2xl px-3 sm:px-4 py-2 sm:py-3"
                            }`}>
                                {chat.role === "user" ? (
                                    <div className="whitespace-pre-wrap break-words">
                                        {chat.content}
                                    </div>
                                ) : (
                                    <div className="prose-container">
                                        {formatMessage(chat.content)}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}

                {/* Show typing animation for the last assistant message */}
                {prevChats.length > 0 && prevChats[prevChats.length - 1].role === "assistant" && latestReply !== null && (
                    <div className="flex justify-start">
                        <div className="max-w-[90%] sm:max-w-3xl bg-gray-100 text-gray-800 rounded-2xl px-3 sm:px-4 py-2 sm:py-3">
                            <div className="prose-container">
                                {formatMessage(latestReply)}
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Auto scroll anchor */}
                <div ref={messagesEndRef} />
            </div>
        </div>
    );
}

export default Chat;