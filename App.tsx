import React, { useState } from 'react';
import Header from './components/Header';
import VirtualTryOn from './components/VirtualTryOn';
import WardrobeHarmonizer from './components/WardrobeHarmonizer';
import StyleAdvisor from './components/StyleAdvisor';

const App = () => {
    const [activeView, setActiveView] = useState<'try-on' | 'wardrobe' | 'advisor'>('try-on');

    const renderActiveView = () => {
        switch (activeView) {
            case 'try-on':
                return <VirtualTryOn />;
            case 'wardrobe':
                return <WardrobeHarmonizer />;
            case 'advisor':
                return <StyleAdvisor />;
            default:
                return <VirtualTryOn />;
        }
    };
    
    // Inject global styles to avoid creating new files.
    const GlobalStyles = () => (
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          margin: 0;
          background-color: #f8f9fa;
          color: #333;
        }
        .container {
          max-width: 960px;
          margin: 0 auto;
          padding: 2rem;
        }
        .card {
            background: #fff;
            border-radius: 8px;
            padding: 2rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
        }
        button {
            background-color: #007bff;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1rem;
            transition: background-color 0.2s;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        button:hover {
            background-color: #0056b3;
        }
        button:disabled {
            background-color: #ccc;
            cursor: not-allowed;
        }
        input[type="text"], textarea {
            width: 100%;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #ccc;
            box-sizing: border-box; /* Important */
        }
        label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: bold;
        }
      `}</style>
    );

    return (
        <>
            <GlobalStyles />
            <Header activeView={activeView} onSelect={setActiveView} />
            <main className="container">
                {renderActiveView()}
            </main>
        </>
    );
};

export default App;
