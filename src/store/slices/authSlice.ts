import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from '@/types';
import { saveToken as persistToken, clearToken as removeToken } from '@/services/authStorage';

const initialState: AuthState = {
  token: null,
  user: null,
  isLoading: false,
  error: null,
};

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string }) => {
    // Placeholder for real API call
    await new Promise(r => setTimeout(r, 400));
    const mockUser: User = {
      id: 1,
      name: credentials.email === 'admin@example.com' ? 'Admin' : 'User',
      email: credentials.email,
      role: credentials.email === 'admin@example.com' ? 'Admin' : 'User',
    };
    const token = 'mock-token';
    await persistToken(token);
    return { token, user: mockUser };
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  await removeToken();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    restoreToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
    },
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Login failed';
      })
      .addCase(logout.fulfilled, state => {
        state.token = null;
        state.user = null;
      });
  },
});

export const { restoreToken, setUser } = authSlice.actions;
export default authSlice.reducer;


