import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

// 1. Thunk untuk Async Process Login pakai Axios
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/login', credentials);
      // Response Axios otomatis menyimpannya di field data
      const token = response.data.data.token;
      
      // Simpan ke localStorage
      localStorage.setItem('accessToken', token);
      
      return token;
    } catch (error) {
      // Tangkap pesan error dari API Dicoding
      const message = error.response?.data?.message || 'Login gagal';
      return rejectWithValue(message);
    }
  }
);

// 2. Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('accessToken') || null,
    isAuthenticated: !!localStorage.getItem('accessToken'),
    isLoading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem('accessToken');
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  // Menangani state berdasarkan status AsyncThunk
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;