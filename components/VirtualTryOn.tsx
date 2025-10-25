import React, { useState, useEffect } from 'react';
import { FamilyMember, Product } from '../types';
import { generateLook } from '../services/geminiService';
import Loader from './Loader';
import { PlusIcon, TrashIcon, UploadIcon } from './IconComponents';

// This is a MOCK function simulating a call to your backend.
// In a real application, this function would make a network request:
// e.g., const response = await fetch(`/api/products?search=${searchTerm}`);
const fetchProductsFromBackend = async (searchTerm: string): Promise<Product[]> => {
  console.log(`Simulating backend fetch for: "${searchTerm}"`);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real backend, you would call the Amazon PA-API here.
  // We'll return mock data based on the search term for this simulation.
  const mockProductCatalog: Product[] = [
    { id: 'p1', name: 'Classic Trench Coat', category: 'Outerwear', imageUrl: 'https://images.unsplash.com/photo-1576722025112-4043b2c6b713?q=80&w=1974&auto=format&fit=crop' },
    { id: 'p2', name: 'Sharp Navy Blue Suit', category: 'Formalwear', imageUrl: 'https://images.unsplash.com/photo-1593032583812-a73b5084f728?q=80&w=1974&auto=format&fit=crop' },
    { id: 'p3', name: 'Cozy Knit Sweater', category: 'Knitwear', imageUrl: 'https://images.unsplash.com/photo-1616258417208-e092681a8e63?q=80&w=1974&auto=format&fit=crop' },
    { id: 'p4', name: 'Leather Biker Jacket', category: 'Outerwear', imageUrl: 'https://images.unsplash.com/photo-1521118224750-11a7afd81a26?q=80&w=1974&auto=format&fit=crop' },
    { id: 'p5', name: 'Summer Floral Dress', category: 'Dresses', imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop' },
    { id: 'p6', name: 'Denim Jeans', category: 'Pants', imageUrl: 'https://images.unsplash.com/photo-1602293589914-9e1957a0a5c3?q=80&w=1976&auto=format&fit=crop' }
  ];

  // Simple filter simulation
  if (!searchTerm) return mockProductCatalog;
  return mockProductCatalog.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
};


const VirtualTryOn = () => {
  const [mainPhoto, setMainPhoto] = useState<{ file: File, previewUrl: string } | null>(null);
  const [familyPhotos, setFamilyPhotos] = useState<FamilyMember[]>([]);
  
  // Product state management
  const [products, setProducts] = useState<Product[]>([]);
  const [isFetchingProducts, setIsFetchingProducts] = useState<boolean>(true);
  const [productError, setProductError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Effect to fetch products when the component mounts or search term changes
  useEffect(() => {
    const loadProducts = async () => {
        setIsFetchingProducts(true);
        setProductError(null);
        try {
            const fetchedProducts = await fetchProductsFromBackend(searchTerm);
            setProducts(fetchedProducts);
        } catch (err) {
            setProductError('Failed to load products. Please try again.');
        } finally {
            setIsFetchingProducts(false);
        }
    };
    
    // Debounce search input to avoid excessive API calls
    const debounceTimeout = setTimeout(() => {
        loadProducts();
    }, 500);

    return () => clearTimeout(debounceTimeout);

  }, [searchTerm]);

  const handleMainPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainPhoto({ file, previewUrl: URL.createObjectURL(file) });
    }
  };

  const addFamilyMember = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newMember: FamilyMember = {
        id: Date.now().toString(),
        photo: file,
        previewUrl: URL.createObjectURL(file),
      };
      setFamilyPhotos([...familyPhotos, newMember]);
    }
    e.target.value = '';
  };

  const removeFamilyMember = (id: string) => {
    setFamilyPhotos(familyPhotos.filter(member => member.id !== id));
  };
  
  const handleGenerateClick = async () => {
    if (!mainPhoto || !selectedProduct) {
      setError("Please upload a main photo and select a product to try on.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      // Fetch the product image and convert it to a File object
      const response = await fetch(selectedProduct.imageUrl);
      const blob = await response.blob();
      const productFile = new File([blob], `${selectedProduct.id}.jpg`, { type: blob.type });

      const familyFiles = familyPhotos.map(member => member.photo);
      const imageUrl = await generateLook(mainPhoto.file, productFile, familyFiles, selectedProduct.name);
      setGeneratedImage(imageUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Virtual Try-On</h2>
      <p>Upload a photo of yourself, select a product, and see how it looks on you.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <h4>1. Upload Your Photos</h4>
          <div style={{ marginBottom: '1rem' }}>
            <label>Main Photo*</label>
            <input type="file" accept="image/*" onChange={handleMainPhotoChange} style={{ display: 'none' }} id="main-photo-upload" />
            <label htmlFor="main-photo-upload" style={uploadBoxStyle}>
                {mainPhoto ? <img src={mainPhoto.previewUrl} alt="Main" style={previewImageStyle} /> : <UploadIcon />}
            </label>
          </div>
          
          <div>
            <label>Family Members (optional)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {familyPhotos.map(member => (
                <div key={member.id} style={{ position: 'relative' }}>
                  <img src={member.previewUrl} alt="Family member" style={{...previewImageStyle, width: '100px', height: '100px'}} />
                  <button onClick={() => removeFamilyMember(member.id)} style={deleteButtonStyle}><TrashIcon /></button>
                </div>
              ))}
              <input type="file" accept="image/*" onChange={addFamilyMember} style={{ display: 'none' }} id="family-photo-upload" />
              <label htmlFor="family-photo-upload" style={{...uploadBoxStyle, width: '100px', height: '100px'}}>
                <PlusIcon />
              </label>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
             <h4>2. Select a Product to Try On*</h4>
             <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ marginBottom: '1rem' }}
             />
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '1rem', minHeight: '150px' }}>
                {isFetchingProducts ? <Loader /> :
                 productError ? <p style={{ color: 'red' }}>{productError}</p> :
                 products.length === 0 ? <p>No products found.</p> :
                 products.map(product => (
                    <div key={product.id} onClick={() => setSelectedProduct(product)} style={{...productBoxStyle, border: selectedProduct?.id === product.id ? '3px solid #007bff' : '2px dashed #ccc' }}>
                         <img src={product.imageUrl} alt={product.name} style={previewImageStyle} />
                         <div style={productNameStyle}>{product.name}</div>
                    </div>
                 ))}
             </div>
          </div>
          
          <button onClick={handleGenerateClick} disabled={isLoading || !mainPhoto || !selectedProduct} style={{ marginTop: '2rem', width: '100%' }}>
            {isLoading ? 'Generating...' : 'Generate Look'}
          </button>
        </div>

        <div>
          <h4>Generated Look</h4>
          <div style={resultBoxStyle}>
            {isLoading && <Loader />}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {generatedImage && <img src={generatedImage} alt="Generated look" style={{ width: '100%', height: 'auto', borderRadius: '4px' }} />}
            {!isLoading && !error && !generatedImage && <p>Your generated image will appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

const uploadBoxStyle: React.CSSProperties = {
  border: '2px dashed #ccc',
  borderRadius: '8px',
  width: '150px',
  height: '150px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
  overflow: 'hidden',
  background: '#f8f9fa'
};

const productBoxStyle: React.CSSProperties = {
  borderRadius: '8px',
  height: '150px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
  overflow: 'hidden',
  position: 'relative',
  background: '#f8f9fa'
};

const productNameStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'rgba(0,0,0,0.6)',
    color: 'white',
    padding: '4px',
    fontSize: '0.75rem',
    textAlign: 'center',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
};

const previewImageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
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
    minHeight: '400px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f8f9fa',
    padding: '1rem',
    textAlign: 'center'
};


export default VirtualTryOn;