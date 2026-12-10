import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { getDefaultHomeRoute, ROLE_LABELS } from '../utils/permissions.js';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { token, user } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const homeRoute = getDefaultHomeRoute(user.role);
    return (
      <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)', marginTop: 20 }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          backgroundColor: 'var(--danger-bg)',
          color: 'var(--danger)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 14
        }}>
          <ShieldAlert size={28} />
        </div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: 6 }}>
          Không có quyền truy cập (403)
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: 420, marginBottom: 18 }}>
          Tài khoản với vai trò <b>{ROLE_LABELS[user.role] || user.role}</b> không được phép truy cập chức năng này.
        </p>
        <a href={homeRoute} className="btn btn-primary">
          Quay về trang chính của bạn
        </a>
      </div>
    );
  }

  return children;
}
