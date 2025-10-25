import React, { useState } from 'react';
import { WardrobeItem } from '../types';
import { harmonizeWardrobe } from '../services/geminiService';
import Loader from './Loader';
import { PlusIcon, TrashIcon } from './IconComponents';

const WardrobeHarmonizer = () => {
    const [items, setItems] = useState<WardrobeItem[]>([]);
    const [advice, setAdvice] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            // Fix: Explicitly type `file` as `File` to resolve type inference issues.
            const newItems: WardrobeItem[] = Array.from(files).map((file: File) => ({
                id: `${file.name}-${Date.now()}`,
                file: file,
                previewUrl: URL.createObjectURL(file)
            }));
            setItems(prev => [...prev, ...newItems]);
        }
    };

    const removeItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleGenerateClick = async () => {
        if (items.length < 2) {
            setError("Please upload at least 2 wardrobe items.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setAdvice('');
        try {
            const itemFiles = items.map(item => item.file);
            const result = await harmonizeWardrobe(itemFiles);
            setAdvice(result);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>Wardrobe Harmonizer</h2>
            <p>Upload photos of your clothing items, and our AI stylist will suggest outfits and identify key missing pieces to complete your wardrobe.</p>

            <div style={{ marginBottom: '2rem' }}>
                <h4>Your Wardrobe Items</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    {items.map(item => (
                        <div key={item.id} style={{ position: 'relative' }}>
                            <img src={item.previewUrl} alt="Wardrobe item" style={previewImageStyle} />
                            <button onClick={() => removeItem(item.id)} style={deleteButtonStyle}><TrashIcon /></button>
                        </div>
                    ))}
                    <input type="file" accept="image/*" multiple onChange={handleFileChange} style={{ display: 'none' }} id="wardrobe-upload" />
                    <label htmlFor="wardrobe-upload" style={{...uploadBoxStyle, ...previewImageStyle}}>
                        <PlusIcon />
                    </label>
                </div>
            </div>

            <button onClick={handleGenerateClick} disabled={isLoading || items.length < 2} style={{ width: '100%', marginBottom: '2rem' }}>
                {isLoading ? 'Analyzing...' : 'Harmonize My Wardrobe'}
            </button>

            <h4>Style Suggestions</h4>
            <div style={resultBoxStyle}>
                {isLoading && <Loader />}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {advice && <div style={{ whiteSpace: 'pre-wrap', textAlign: 'left', width: '100%', fontFamily: 'monospace' }}>{advice}</div>}
                {!isLoading && !error && !advice && <p>Your style suggestions will appear here.</p>}
            </div>
        </div>
    );
};

const uploadBoxStyle: React.CSSProperties = {
  border: '2px dashed #ccc',
  borderRadius: '8px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
  background: '#f8f9fa'
};

const previewImageStyle: React.CSSProperties = {
  width: '120px',
  height: '120px',
  objectFit: 'cover',
  borderRadius: '8px'
};

const deleteButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: '5px',
    right: '5px',
    background: 'rgba(0,0,0,0.5)',
    border: 'none',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    color: 'white',
    cursor: 'pointer',
    padding: '4px',
};


const resultBoxStyle: React.CSSProperties = {
    border: '1px solid #eee',
    borderRadius: '8px',
    minHeight: '200px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f8f9fa',
    padding: '1.5rem',
    textAlign: 'center'
};

export default WardrobeHarmonizer;