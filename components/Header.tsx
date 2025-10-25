import React from 'react';

type ActiveView = 'try-on' | 'wardrobe' | 'advisor';

interface HeaderProps {
    onSelect: (view: ActiveView) => void;
    activeView: ActiveView;
}

const Header: React.FC<HeaderProps> = ({ onSelect, activeView }) => {
    const navItems = [
        { id: 'try-on', label: 'Virtual Try-On' },
        { id: 'wardrobe', label: 'Wardrobe Harmonizer' },
        { id: 'advisor', label: 'Style Advisor' },
    ] as const;

    return (
        <header style={{ padding: '1rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>StyleSculpt AI</h1>
            <nav>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', gap: '1rem' }}>
                    {navItems.map(item => (
                        <li key={item.id}>
                            <button
                                onClick={() => onSelect(item.id)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: '0.5rem 1rem',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    fontWeight: activeView === item.id ? 'bold' : 'normal',
                                    textDecoration: activeView === item.id ? 'underline' : 'none',
                                    color: activeView === item.id ? '#0056b3' : '#007bff',
                                    textDecorationColor: '#0056b3',
                                    textUnderlineOffset: '4px'
                                }}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
