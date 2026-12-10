import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice.js';
import { clearNotifications, markAllNotificationsSeen } from '../redux/slices/notificationSlice.js';
import { ROLE_LABELS, ROLE_COLORS } from '../utils/permissions.js';
import ChangePasswordModal from './ChangePasswordModal.jsx';
import { Calendar, Clock, Menu, KeyRound, LogOut, Bell } from 'lucide-react';

export default function Header({ onMenuToggle }) {
  const [time, setTime] = useState(new Date());
  const [isPwdOpen, setIsPwdOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);

  const bellWrapperRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { counts, items, seenKeys } = useSelector((state) => state.notification);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (bellWrapperRef.current && !bellWrapperRef.current.contains(e.target)) {
        setBellOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadItemsCount = items.filter((it) => !seenKeys.includes(it.event_key)).length;
  const badgeNumber = unreadItemsCount > 0 ? unreadItemsCount : counts.badge_count;

  const formatDate = (date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const handleToggleBell = () => {
    const nextOpen = !bellOpen;
    setBellOpen(nextOpen);
    if (nextOpen) {
      dispatch(markAllNotificationsSeen());
    }
  };

  const handleNotificationClick = (item) => {
    setBellOpen(false);
    if (item.target_path) {
      navigate(item.target_path);
    }
  };

  const handleLogout = () => {
    dispatch(clearNotifications());
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const roleColor = ROLE_COLORS[user?.role] || { bg: '#fef3c7', color: '#92400e' };

  return (
    <>
      <header className="top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            onClick={onMenuToggle}
            className="mobile-menu-btn"
            aria-label="Mở menu"
          >
            <Menu size={20} />
          </button>

          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {user.name}
              </span>
              <span style={{
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontWeight: 700,
                backgroundColor: roleColor.bg,
                color: roleColor.color,
              }}>
                {ROLE_LABELS[user.role] || user.role}
              </span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="header-date" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.825rem' }}>
            <Calendar size={15} />
            <span>{formatDate(time)}</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--primary)',
            background: '#f8fafc',
            border: '1px solid var(--border)',
            padding: '4px 10px',
            borderRadius: 6,
            fontSize: '0.825rem',
            fontWeight: 600
          }}>
            <Clock size={15} />
            <span>{formatTime(time)}</span>
          </div>

          {/* Chuông Thông báo theo Chức vụ */}
          <div ref={bellWrapperRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={handleToggleBell}
              className="btn btn-secondary btn-sm"
              style={{ position: 'relative', padding: '6px 10px' }}
              title="Thông báo công việc theo chức vụ"
            >
              <Bell size={16} color={badgeNumber > 0 ? '#b45309' : 'var(--text-muted)'} />
              {badgeNumber > 0 && (
                <span style={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  minWidth: 18,
                  height: 18,
                  padding: '0 5px',
                  borderRadius: 999,
                  backgroundColor: '#dc2626',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}>
                  {badgeNumber}
                </span>
              )}
            </button>

            {bellOpen && (
              <div style={{
                position: 'absolute',
                top: '115%',
                right: 0,
                width: 340,
                maxWidth: '90vw',
                backgroundColor: '#fff',
                borderRadius: 12,
                border: '1px solid var(--border)',
                boxShadow: '0 15px 30px -5px rgba(0,0,0,0.2)',
                zIndex: 100,
                overflow: 'hidden',
              }}>
                <div style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  backgroundColor: '#fafaf9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    Thông báo ({ROLE_LABELS[user?.role] || user?.role})
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Tự động cập nhật mỗi 5 giây
                  </span>
                </div>

                <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                  {items.length === 0 ? (
                    <p style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Hiện chưa có thông báo mới nào.
                    </p>
                  ) : (
                    items.map((item) => (
                      <button
                        key={item.event_key}
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '11px 16px',
                          border: 'none',
                          borderBottom: '1px solid var(--border)',
                          backgroundColor: item.is_urgent ? '#fffbeb' : '#fff',
                          cursor: 'pointer',
                          display: 'block',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--primary)' }}>
                            {item.title}
                          </span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {item.order_date?.slice(11, 16) || ''}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-main)', margin: 0 }}>
                          {item.message}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsPwdOpen(true)}
            className="btn btn-secondary btn-sm"
            title="Đổi mật khẩu"
          >
            <KeyRound size={14} />
            <span className="hide-sm">Đổi MK</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-secondary btn-sm"
            style={{ color: 'var(--danger)' }}
            title="Đăng xuất"
          >
            <LogOut size={14} />
          </button>
        </div>
      </header>

      <ChangePasswordModal isOpen={isPwdOpen} onClose={() => setIsPwdOpen(false)} />
    </>
  );
}
