import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Modal from './Modal';
import { changePasswordRequest } from '../redux/slices/authSlice.js';
import { useToast } from '../context/ToastContext';

export default function ChangePasswordModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      showToast('Vui lòng nhập đầy đủ mật khẩu.', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('Mật khẩu mới phải có ít nhất 6 ký tự.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Xác nhận mật khẩu mới không khớp.', 'error');
      return;
    }

    setLoading(true);
    dispatch(
      changePasswordRequest({
        data: {
          current_password: currentPassword,
          new_password: newPassword,
        },
        onSuccess: () => {
          setLoading(false);
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          showToast('Đổi mật khẩu thành công!');
          onClose();
        },
        onError: (msg) => {
          setLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Đổi mật khẩu tài khoản" maxWidth={440}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Mật khẩu hiện tại *</label>
          <input
            type="password"
            className="form-input"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Mật khẩu mới (tối thiểu 6 ký tự) *</label>
          <input
            type="password"
            className="form-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Nhập lại mật khẩu mới *</label>
          <input
            type="password"
            className="form-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
          <button type="button" onClick={onClose} className="btn btn-secondary" disabled={loading}>
            Hủy
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Đang cập nhật...' : 'Lưu mật khẩu mới'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
