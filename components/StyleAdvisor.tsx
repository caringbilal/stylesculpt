import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, ChatRole } from '../types';
import { getStyleAdvice } from '../services/geminiService';
import { SendIcon } from './IconComponents';
import Loader from './Loader';


const StyleAdvisor = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: ChatRole.AI, text: "Hello! I'm your personal Style Advisor. How can I help you with your fashion questions today?" }
    ]);
    const [userInput, setUserInput] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const currentInput = userInput;
        const userMessage: ChatMessage = { role: ChatRole.USER, text: currentInput };

        setMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setIsLoading(true);
        setError(null);

        try {
            const aiResponse = await getStyleAdvice(messages, currentInput);
            setMessages(prev => [...prev, { role: ChatRole.AI, text: aiResponse }]);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(errorMessage);
            setMessages(prev => [...prev, { role: ChatRole.AI, text: `Sorry, I encountered an error: ${errorMessage}` }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>AI Style Advisor</h2>
            <div style={chatContainerStyle} ref={chatContainerRef}>
                {messages.map((msg, index) => (
                    <div key={index} style={getMessageStyle(msg.role)}>
                        <div style={getMessageBubbleStyle(msg.role)}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div style={getMessageStyle(ChatRole.AI)}>
                        <div style={getMessageBubbleStyle(ChatRole.AI)}>
                            <Loader/>
                        </div>
                    </div>
                 )}
            </div>
            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            <form onSubmit={handleSendMessage} style={formStyle}>
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Ask for style advice..."
                    style={{ flexGrow: 1, marginRight: '10px' }}
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !userInput.trim()}>
                    <SendIcon />
                </button>
            </form>
        </div>
    );
};

const chatContainerStyle: React.CSSProperties = {
    height: '60vh',
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '1rem',
    overflowY: 'auto',
    marginBottom: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    background: '#f8f9fa'
};

const getMessageStyle = (role: ChatRole): React.CSSProperties => ({
    display: 'flex',
    justifyContent: role === ChatRole.USER ? 'flex-end' : 'flex-start',
});

const getMessageBubbleStyle = (role: ChatRole): React.CSSProperties => ({
    maxWidth: '70%',
    padding: '0.75rem 1rem',
    borderRadius: '18px',
    margin: 0,
    background: role === ChatRole.USER ? '#007bff' : '#e9ecef',
    color: role === ChatRole.USER ? 'white' : 'black',
    lineHeight: '1.5',
    whiteSpace: 'pre-wrap',
});

const formStyle: React.CSSProperties = {
    display: 'flex',
    width: '100%'
};

export default StyleAdvisor;
