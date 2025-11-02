import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Document {
  id: string;
  name: string;
  type: 'photo' | 'text' | 'file';
  url?: string;
  content?: string;
  size?: number;
  uploadedAt: string;
}

export type DocumentFilter = 'all' | 'photo' | 'text' | 'file';

interface DocumentsState {
  items: Document[];
  filter: DocumentFilter;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
}

const initialState: DocumentsState = {
  items: [
    {
      id: '1',
      name: 'Sample Image.jpg',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1557683316-973673baf926',
      size: 2048000,
      uploadedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Meeting Notes.txt',
      type: 'text',
      content: 'Sample meeting notes content...',
      size: 1024,
      uploadedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Report.pdf',
      type: 'file',
      url: '#',
      size: 512000,
      uploadedAt: new Date().toISOString(),
    },
  ],
  filter: 'all',
  searchQuery: '',
  isLoading: false,
  error: null,
};

const documentsSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    addDocument: (state, action: PayloadAction<Document>) => {
      state.items.unshift(action.payload);
      state.error = null;
    },
    deleteDocument: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(doc => doc.id !== action.payload);
    },
    updateDocument: (state, action: PayloadAction<Document>) => {
      const index = state.items.findIndex(doc => doc.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    setFilter: (state, action: PayloadAction<DocumentFilter>) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  addDocument, 
  deleteDocument, 
  updateDocument, 
  setFilter, 
  setSearchQuery,
  setLoading,
  setError,
  clearError
} = documentsSlice.actions;

export default documentsSlice.reducer;