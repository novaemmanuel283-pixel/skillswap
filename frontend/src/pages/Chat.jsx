import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const socket = io('https://skillswap-backend-yd6h.onrender.com');

function Chat() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const otherUserId = searchParams.get('with');

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    socket.emit('joinRoom', user._id);
  }, [user]);

  useEffect(() => {
    if (!otherUserId) return;

    const fetchHistory = async () => {
      try {
        const res = await API.get(`/messages/${otherUserId}`);
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, [otherUserId]);

  useEffect(() => {
    const handleReceive = (message) => {
      const isRelevant =
        (message.sender === otherUserId && message.receiver === user._id) ||
        (message.sender === user._id && message.receiver === otherUserId);

      if (isRelevant) {
        setMessages((prev) => [...prev, message]);
      }
    };

    socket.on('receiveMessage', handleReceive);
    return () => socket.off('receiveMessage', handleReceive);
  }, [otherUserId, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !otherUserId) return;

    socket.emit('sendMessage', {
      senderId: user._id,
      receiverId: otherUserId,
      content: newMessage,
    });
    setNewMessage('');
  };

  if (!otherUserId) {
    return (
      <div className="p-8 text-gray-500">
        No conversation selected. Visit a user's profile and click "Message" to start chatting.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8 flex flex-col h-[80vh]">
      <h1 className="text-xl font-bold text-gray-800 mb-4">Chat</h1>

      <div className="flex-1 bg-white rounded-lg shadow-sm p-4 overflow-y-auto space-y-2">
        {messages.map((msg, i) => {
          const isMine = msg.sender === user._id;
          return (
            <div
              key={msg._id || i}
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                isMine
                  ? 'bg-blue-600 text-white ml-auto'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {msg.content}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2 mt-4">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default Chat;