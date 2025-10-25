export interface FamilyMember {
  id: string;
  photo: File;
  previewUrl: string;
}

export interface WardrobeItem {
  id: string;
  file: File;
  previewUrl: string;
}

export interface GeneratedImage {
  src: string;
  prompt: string;
}

export enum ChatRole {
    USER = 'user',
    AI = 'ai'
}

export interface ChatMessage {
    role: ChatRole;
    text: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
}
