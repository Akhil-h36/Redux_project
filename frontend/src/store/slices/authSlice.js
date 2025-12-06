import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

// Async Thunks
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue, dispatch }) => {
    try {
      const response = await axiosInstance.post('/auth/login/', {
        email,
        password,
      });
      
      // Save to localStorage
      localStorage.setItem('access', response.data.access);
      localStorage.setItem('refresh', response.data.refresh);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Login failed');
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async ({ username, email, phone_number, password, password2 }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/auth/register/', {
        username,
        email,
        phone_number,
        password,
        password2,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Registration failed');
    }
  }
);

export const adminLogin = createAsyncThunk(
  'auth/adminLogin',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/auth/admin/login/', {
        email,
        password,
      });
      
      if (!response.data.user.is_admin) {
        return rejectWithValue('Access denied. Admin privileges required.');
      }
      
      // Save to localStorage
      localStorage.setItem('admin_access', response.data.access);
      localStorage.setItem('admin_refresh', response.data.refresh);
      localStorage.setItem('admin_user', JSON.stringify(response.data.user));
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Admin login failed');
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { dispatch }) => {
    // Clear localStorage
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    
    // Dispatch clearAuth action
    dispatch(clearAuth());
  }
);

export const adminLogout = createAsyncThunk(
  'auth/adminLogout',
  async (_, { dispatch }) => {
    // Clear localStorage
    localStorage.removeItem('admin_access');
    localStorage.removeItem('admin_refresh');
    localStorage.removeItem('admin_user');
    
    // Dispatch clearAdmin action
    dispatch(clearAdmin());
  }
);

// Load initial state from localStorage
const loadInitialState = () => {
  const accessToken = localStorage.getItem('access');
  const refreshToken = localStorage.getItem('refresh');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  const adminAccessToken = localStorage.getItem('admin_access');
  const adminRefreshToken = localStorage.getItem('admin_refresh');
  const adminUser = JSON.parse(localStorage.getItem('admin_user') || 'null');
  
  return {
    user: user || null,
    accessToken: accessToken || null,
    refreshToken: refreshToken || null,
    loading: false,
    error: null,
    
    adminUser: adminUser || null,
    adminAccessToken: adminAccessToken || null,
    adminRefreshToken: adminRefreshToken || null,
    adminLoading: false,
    adminError: null,
    
    // New state for tracking if login just happened
    justLoggedIn: false,
  };
};

const authSlice = createSlice({
  name: 'auth',
  initialState: loadInitialState(),
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
      state.justLoggedIn = false;
    },
    clearAdmin: (state) => {
      state.adminUser = null;
      state.adminAccessToken = null;
      state.adminRefreshToken = null;
      state.adminError = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    clearError: (state) => {
      state.error = null;
      state.adminError = null;
    },
    // Action specifically to reset justLoggedIn flag
    resetJustLoggedIn: (state) => {
      state.justLoggedIn = false;
    },
    // Action to clear all UI-related flags
    clearUIFlags: (state) => {
      state.justLoggedIn = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // User Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.justLoggedIn = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.access;
        state.refreshToken = action.payload.refresh;
        state.error = null;
        
        // Set flag to indicate successful login
        // This can be used by components to clear UI states
        state.justLoggedIn = true;
        
        // Note: We don't save to localStorage here because
        // it's already done in the thunk
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.justLoggedIn = false;
      })
      
      // User Registration
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Admin Login
      .addCase(adminLogin.pending, (state) => {
        state.adminLoading = true;
        state.adminError = null;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.adminLoading = false;
        state.adminUser = action.payload.user;
        state.adminAccessToken = action.payload.access;
        state.adminRefreshToken = action.payload.refresh;
        state.adminError = null;
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.adminLoading = false;
        state.adminError = action.payload;
      })
      
      // Logout
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        // The actual state clearing is done by clearAuth reducer
        // which is dispatched in the thunk
      })
      .addCase(logout.rejected, (state) => {
        state.loading = false;
      })
      
      // Admin Logout
      .addCase(adminLogout.pending, (state) => {
        state.adminLoading = true;
      })
      .addCase(adminLogout.fulfilled, (state) => {
        state.adminLoading = false;
        // The actual state clearing is done by clearAdmin reducer
        // which is dispatched in the thunk
      })
      .addCase(adminLogout.rejected, (state) => {
        state.adminLoading = false;
      });
  },
});

export const { 
  clearAuth, 
  clearAdmin, 
  setUser, 
  clearError, 
  resetJustLoggedIn,
  clearUIFlags 
} = authSlice.actions;

export default authSlice.reducer;