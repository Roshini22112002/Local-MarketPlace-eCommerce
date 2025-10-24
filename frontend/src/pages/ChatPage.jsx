import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

import { SearchIcon, AttachmentIcon, SendIcon } from '../components/Icons.jsx';

// --- Dummy Data ---
const chats = [
    { id: 1, name: 'Sophia Bennett', lastMessage: 'Here are the additional photos...', time: '10:32 AM', avatar: 'https://i.pravatar.cc/50?img=1', unread: true },
    { id: 2, name: 'Liam Carter', lastMessage: 'You: Sure thing!', time: '1d', avatar: 'https://i.pravatar.cc/50?img=2' },
    { id: 3, name: 'Olivia Davis', lastMessage: 'Sounds good, thanks!', time: '3d', avatar: 'https://i.pravatar.cc/50?img=3' },
    { id: 4, name: 'Noah Evans', lastMessage: 'You: No problem.', time: '1d', avatar: 'https://i.pravatar.cc/50?img=4' },
    { id: 5, name: 'Ava Foster', lastMessage: 'Perfect, thank you so much!', time: '2d', avatar: 'https://i.pravatar.cc/50?img=5' },
    { id: 6, name: 'Ethan Green', lastMessage: 'You: Got it.', time: '1d', avatar: 'https://i.pravatar.cc/50?img=6' },
];

const messages = [
    { text: 'Hi there! I\'m interested in the vintage leather jacket you have listed. Could you tell me more about its condition?', time: '10:28 AM', sent: false, avatar: 'https://i.pravatar.cc/50?img=1' },
    { text: 'Hello Sophia, thanks for reaching out! The jacket is in excellent condition, with only minor wear consistent with its age. No major flaws or damage. It\'s been well-maintained.', time: '10:29 AM', sent: true, avatar: 'https://i.pravatar.cc/50?img=10' },
    { text: 'That sounds great! Do you have any additional photos, perhaps showing the lining and any close-ups of the details?', time: '10:30 AM', sent: false, avatar: 'https://i.pravatar.cc/50?img=1' },
    { text: 'Certainly! I\'ll send over a few more photos in just a moment. Is there anything specific you\'d like to see in the close-ups?', time: '10:31 AM', sent: true, avatar: 'https://i.pravatar.cc/50?img=10' },
    { text: 'It would be helpful to see the stitching and any areas of wear on the cuffs and collar. Thanks!', time: '10:31 AM', sent: false, avatar: 'https://i.pravatar.cc/50?img=1' },
];


// --- Chat Component ---
const ChatPage = () => {
    const [activeChatId, setActiveChatId] = useState(1);
    const activeChat = chats.find(chat => chat.id === activeChatId);

    return (
        <div className="min-h-screen bg-blue-100 font-sans">
            <Navbar />
            <div className="flex items-center justify-center p-4 pt-24">
                <div className="w-full max-w-7xl h-[calc(100vh-7rem)] flex rounded-2xl shadow-2xl bg-white overflow-hidden">

                {/* Sidebar: Chat List */}
                <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                        <div className="relative">
                            <input type="text" placeholder="Search chats" className="w-full py-2 pl-10 pr-4 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400" />
                            <div className="absolute top-1/2 left-3 -translate-y-1/2">
                                <SearchIcon />
                            </div>
                        </div>
                    </div>
                    <div className="flex-grow overflow-y-auto">
                        {chats.map(chat => (
                            <div
                                key={chat.id}
                                onClick={() => setActiveChatId(chat.id)}
                                className={`flex items-center p-3 cursor-pointer transition-colors duration-200 ${chat.id === activeChatId ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                            >
                                {chat.unread && <div className="w-1.5 h-10 bg-green-500 rounded-full mr-2"></div>}
                                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full mr-3" />
                                <div className="flex-grow">
                                    <p className="font-bold text-gray-800">{chat.name}</p>
                                    <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 mb-1">{chat.time}</p>
                                    {chat.unread && <span className="text-xs text-white bg-green-500 rounded-full px-2 py-0.5">...</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Chat Window */}
                <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col bg-gray-50">
                    {/* Chat Header */}
                    <div className="p-3 bg-white border-b border-gray-200 flex items-center shadow-sm">
                        <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full mr-3" />
                        <div>
                            <p className="font-bold text-gray-800">{activeChat.name}</p>
                            <p className="text-xs text-green-500">Online</p>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-grow p-6 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-start mb-4 ${msg.sent ? 'justify-end' : 'justify-start'}`}>
                                {!msg.sent && <img src={msg.avatar} alt="Avatar" className="w-8 h-8 rounded-full mr-3" />}
                                <div className={`max-w-md p-3 rounded-2xl ${msg.sent ? 'bg-green-500 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                                    <p>{msg.text}</p>
                                    <p className={`text-xs mt-1 ${msg.sent ? 'text-green-100' : 'text-gray-400'} text-right`}>{msg.time}</p>
                                </div>
                                {msg.sent && <img src={msg.avatar} alt="Avatar" className="w-8 h-8 rounded-full ml-3" />}
                            </div>
                        ))}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 bg-white border-t border-gray-200 flex items-center">
                        <AttachmentIcon />
                        <input type="text" placeholder="Write a message..." className="flex-grow py-2 px-4 mx-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400" />
                        <button className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-colors duration-200 shadow-lg">
                            <SendIcon />
                        </button>
                    </div>
                </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ChatPage;