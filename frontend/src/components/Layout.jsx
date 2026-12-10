import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotificationsRequest } from '../redux/slices/notificationSlice.js';
import { fetchOrdersRequest } from '../redux/slices/orderSlice.js';
import { fetchTablesRequest } from '../redux/slices/tableSlice.js';
import { fetchDashboardStatsRequest } from '../redux/slices/dashboardSlice.js';
import { ROLES } from '../utils/permissions.js';
import { useToast } from '../context/ToastContext';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const location = useLocation();
  const { token, user } = useSelector((state) => state.auth);
  const { showToast } = useToast();

  const knownKeysRef = useRef(null);
  const locationRef = useRef(location.pathname);

  useEffect(() => {
    locationRef.current = location.pathname;
  }, [location.pathname]);

  // Reset snapshot khi đổi tài khoản đăng nhập
  useEffect(() => {
    knownKeysRef.current = null;
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!token || !user) return;

    const pollNotifications = () => {
      dispatch(
        fetchNotificationsRequest({
          onSuccess: (data) => {
            const items = data?.items || [];
            const currentKeys = new Set(items.map((it) => it.event_key));

            // Lần đầu mới đăng nhập/mở app: lưu mốc, không bật toast cũ
            if (knownKeysRef.current === null) {
              knownKeysRef.current = currentKeys;
              return;
            }

            // Kiểm tra xem có sự kiện mới hoặc thay đổi trạng thái không
            const newEvents = items.filter((it) => !knownKeysRef.current.has(it.event_key));
            const hasAnyChange =
              newEvents.length > 0 || currentKeys.size !== knownKeysRef.current.size;

            knownKeysRef.current = currentKeys;

            if (newEvents.length > 0) {
              const firstImportant =
                newEvents.find((ev) => ev.is_urgent) ||
                (user.role === ROLES.CUSTOMER ? newEvents[0] : null);

              if (firstImportant) {
                showToast(firstImportant.message, 'success');
              }
            }

            // Tự động làm mới dữ liệu trang đang mở khi có biến động đơn hàng
            if (hasAnyChange) {
              const path = locationRef.current;
              if (path === '/barista') {
                dispatch(fetchOrdersRequest({ params: { active_only: 'true', include_items: 'true' } }));
              } else if (path === '/orders') {
                dispatch(fetchOrdersRequest({ params: {} }));
              } else if (path === '/my-orders') {
                dispatch(fetchOrdersRequest({ params: { include_items: 'true' } }));
              } else if (path === '/tables') {
                dispatch(fetchTablesRequest());
              } else if (path === '/dashboard') {
                dispatch(fetchDashboardStatsRequest());
              }
            }
          },
        })
      );
    };

    pollNotifications();
    const timer = setInterval(pollNotifications, 5000);
    return () => clearInterval(timer);
  }, [dispatch, token, user, showToast]);

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Header onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <main className="page-body">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
