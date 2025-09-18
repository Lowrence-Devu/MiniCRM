import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Lead, LeadStatus } from '@/types';

interface LeadsState {
  items: Lead[];
  isLoading: boolean;
  error: string | null;
  filter: LeadStatus | 'All';
}

const initialState: LeadsState = {
  items: [],
  isLoading: false,
  error: null,
  filter: 'All',
};

export const fetchLeads = createAsyncThunk('leads/fetch', async () => {
  await new Promise(r => setTimeout(r, 300));
  const demo: Lead[] = [
    { id: 1, customerId: 1, title: 'Website redesign', description: 'New site', status: 'New', value: 5000, createdAt: new Date().toISOString() },
  ];
  return demo;
});

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    addLead(state, action: PayloadAction<Lead>) {
      state.items.push(action.payload);
    },
    updateLead(state, action: PayloadAction<Lead>) {
      const idx = state.items.findIndex((l: Lead) => l.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteLead(state, action: PayloadAction<number>) {
      state.items = state.items.filter((l: Lead) => l.id !== action.payload);
    },
    setLeadFilter(state, action: PayloadAction<LeadsState['filter']>) {
      state.filter = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchLeads.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Failed to fetch leads';
      });
  },
});

export const { addLead, updateLead, deleteLead, setLeadFilter } = leadsSlice.actions;
export default leadsSlice.reducer;


