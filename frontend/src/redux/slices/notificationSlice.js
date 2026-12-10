import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  counts: {
    badge_count: 0,
    pending_count: 0,
    preparing_count: 0,
    ready_count: 0,
    unpaid_count: 0,
  },
  items: [],
  seenKeys: [],
  loading: false,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    fetchNotificationsRequest: (state) => {
      state.loading = true;
    },
    fetchNotificationsSuccess: (state, action) => {
      state.loading = false;
      state.counts = action.payload.counts || initialState.counts;
      state.items = action.payload.items || [];
    },
    fetchNotificationsFailure: (state) => {
      state.loading = false;
    },
    markAllNotificationsSeen: (state) => {
      state.seenKeys = state.items.map((it) => it.event_key);
    },
    clearNotifications: () => initialState,
  },
});

export const {
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
  markAllNotificationsSeen,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
