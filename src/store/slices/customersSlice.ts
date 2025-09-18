import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Customer } from '@/types';

interface CustomersState {
  items: Customer[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CustomersState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchCustomers = createAsyncThunk('customers/fetch', async () => {
  // Placeholder
  await new Promise(r => setTimeout(r, 300));
  const demo: Customer[] = [
    { id: 1, name: 'Acme Inc', email: 'info@acme.com', phone: '1234567890', company: 'Acme' },
  ];
  return demo;
});

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    addCustomer(state, action: PayloadAction<Customer>) {
      state.items.push(action.payload);
    },
    updateCustomer(state, action: PayloadAction<Customer>) {
      const idx = state.items.findIndex((c: Customer) => c.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteCustomer(state, action: PayloadAction<number>) {
      state.items = state.items.filter((c: Customer) => c.id !== action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCustomers.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Failed to fetch customers';
      });
  },
});

export const { addCustomer, updateCustomer, deleteCustomer } = customersSlice.actions;
export default customersSlice.reducer;


