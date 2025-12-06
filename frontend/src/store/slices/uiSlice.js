import { createSlice } from '@reduxjs/toolkit';
import { login, adminLogin, logout, adminLogout } from './authSlice';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    showDropdown: false,
    showLogoutModal: false,
    showCreateModal: false,
    showEditModal: false,
    showDeleteModal: false,
    notifications: [],
  },
  reducers: {
    toggleDropdown: (state) => {
      state.showDropdown = !state.showDropdown;
    },
    closeDropdown: (state) => {
      state.showDropdown = false;
    },
    showLogoutModal: (state) => {
      state.showLogoutModal = true;
    },
    hideLogoutModal: (state) => {
      state.showLogoutModal = false;
    },
    showCreateModal: (state) => {
      state.showCreateModal = true;
    },
    hideCreateModal: (state) => {
      state.showCreateModal = false;
    },
    showEditModal: (state) => {
      state.showEditModal = true;
    },
    hideEditModal: (state) => {
      state.showEditModal = false;
    },
    showDeleteModal: (state) => {
      state.showDeleteModal = true;
    },
    hideDeleteModal: (state) => {
      state.showDeleteModal = false;
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        message: action.payload.message,
        type: action.payload.type || 'info',
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
    },
    clearAllModals: (state) => {
      state.showDropdown = false;
      state.showLogoutModal = false;
      state.showCreateModal = false;
      state.showEditModal = false;
      state.showDeleteModal = false;
    },
    resetUI: (state) => {
      state.showDropdown = false;
      state.showLogoutModal = false;
      state.showCreateModal = false;
      state.showEditModal = false;
      state.showDeleteModal = false;
      state.notifications = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Clear all modals on successful login
      .addCase(login.fulfilled, (state) => {
        state.showDropdown = false;
        state.showLogoutModal = false;
        state.showCreateModal = false;
        state.showEditModal = false;
        state.showDeleteModal = false;
      })
      // Clear all modals on successful admin login
      .addCase(adminLogin.fulfilled, (state) => {
        state.showDropdown = false;
        state.showLogoutModal = false;
        state.showCreateModal = false;
        state.showEditModal = false;
        state.showDeleteModal = false;
      })
      // Clear all modals on logout
      .addCase(logout.fulfilled, (state) => {
        state.showDropdown = false;
        state.showLogoutModal = false;
        state.showCreateModal = false;
        state.showEditModal = false;
        state.showDeleteModal = false;
      })
      // Clear all modals on admin logout
      .addCase(adminLogout.fulfilled, (state) => {
        state.showDropdown = false;
        state.showLogoutModal = false;
        state.showCreateModal = false;
        state.showEditModal = false;
        state.showDeleteModal = false;
      });
  },
});

export const {
  toggleDropdown,
  closeDropdown,
  showLogoutModal,
  hideLogoutModal,
  showCreateModal,
  hideCreateModal,
  showEditModal,
  hideEditModal,
  showDeleteModal,
  hideDeleteModal,
  addNotification,
  removeNotification,
  clearAllModals,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;