import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchCustomersRequest,
  createCustomerRequest,
  updateCustomerRequest,
  deleteCustomerRequest,
} from '../redux/slices/customerSlice.js';
import { hasPermission } from '../utils/permissions.js';
import { getGeneralStatusMeta } from '../utils/labels.js';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';
import { Plus, Search, Edit2, Trash2, Users, Phone, Mail, MapPin, Receipt } from 'lucide-react';

const initialForm = {
  customer_name: '',
  phone: '',
  email: '',
  address: '',
  status: 'ACTIVE'
};

export default function CustomersPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { customers, loading } = useSelector((state) => state.customer);
  const { showToast } = useToast();

  const canManage = hasPermission(user?.role, 'MANAGE_CUSTOMERS');
  const canDelete = hasPermission(user?.role, 'DELETE_CUSTOMER');

  const [search, setSearch] = useState('');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [formLoading, setFormLoading] = useState(false);

  // Delete
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchCustomers = () => {
    const params = {};
    if (search.trim()) params.search = search.trim();
    dispatch(
      fetchCustomersRequest({
        params,
        onError: (msg) => showToast(msg, 'error'),
      })
    );
  };

  useEffect(() => {
    fetchCustomers();
  }, [dispatch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCustomers();
  };

  const openCreateModal = () => {
    setEditingCustomer(null);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const openEditModal = (cust) => {
    setEditingCustomer(cust);
    setFormData({
      customer_name: cust.customer_name,
      phone: cust.phone || '',
      email: cust.email || '',
      address: cust.address || '',
      status: cust.status || 'ACTIVE'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.customer_name.trim()) {
      showToast('Tên khách hàng không được để trống.', 'error');
      return;
    }

    if (formData.phone && formData.phone.trim()) {
      const cleaned = formData.phone.replace(/[\s.-]/g, '');
      if (!/^(\+84|0)[0-9]{8,10}$/.test(cleaned)) {
        showToast('Số điện thoại không hợp lệ (VD: 0901234567).', 'error');
        return;
      }
    }

    if (formData.email && formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        showToast('Định dạng email không hợp lệ.', 'error');
        return;
      }
    }

    setFormLoading(true);
    if (editingCustomer) {
      dispatch(
        updateCustomerRequest({
          id: editingCustomer.customer_id,
          data: formData,
          onSuccess: () => {
            setFormLoading(false);
            setIsModalOpen(false);
            showToast('Cập nhật khách hàng thành công!');
          },
          onError: (msg) => {
            setFormLoading(false);
            showToast(msg, 'error');
          },
        })
      );
    } else {
      dispatch(
        createCustomerRequest({
          data: formData,
          onSuccess: () => {
            setFormLoading(false);
            setIsModalOpen(false);
            showToast('Thêm khách hàng mới thành công!');
          },
          onError: (msg) => {
            setFormLoading(false);
            showToast(msg, 'error');
          },
        })
      );
    }
  };

  const handleDelete = () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    dispatch(
      deleteCustomerRequest({
        id: deleteId,
        onSuccess: () => {
          setDeleteLoading(false);
          setDeleteId(null);
          showToast('Đã xóa khách hàng.');
        },
        onError: (msg) => {
          setDeleteLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Khách hàng</h1>
          <p className="page-subtitle">Thông tin khách hàng, liên hệ và tra cứu lịch sử đơn đã đặt</p>
        </div>
        {canManage && (
          <button onClick={openCreateModal} className="btn btn-primary">
            <Plus size={18} />
            <span>Thêm khách hàng</span>
          </button>
        )}
      </div>

      {/* Search */}
      <div className="filter-bar">
        <form onSubmit={handleSearchSubmit} className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Tìm theo tên, số điện thoại hoặc email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
        <button type="submit" onClick={handleSearchSubmit} className="btn btn-secondary btn-sm">
          Tìm kiếm
        </button>
      </div>

      {loading && customers.length === 0 ? (
        <div className="state-container">
          <div className="spinner" />
          <p>Đang tải danh sách khách hàng qua Redux Saga...</p>
        </div>
      ) : customers.length === 0 ? (
        <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
          <Users size={40} color="var(--text-muted)" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 600 }}>Không tìm thấy khách hàng nào</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 70 }}>Mã KH</th>
                <th>Tên Khách Hàng</th>
                <th>Số Điện Thoại</th>
                <th>Email</th>
                <th>Địa Chỉ</th>
                <th>Trạng Thái</th>
                <th style={{ textAlign: 'center', width: 130 }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.customer_id}>
                  <td style={{ fontWeight: 600 }}>#{c.customer_id}</td>
                  <td style={{ fontWeight: 600 }}>{c.customer_name}</td>
                  <td>
                    {c.phone ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Phone size={14} color="var(--text-muted)" />
                        {c.phone}
                      </span>
                    ) : '-'}
                  </td>
                  <td>
                    {c.email ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Mail size={14} color="var(--text-muted)" />
                        {c.email}
                      </span>
                    ) : '-'}
                  </td>
                  <td>
                    {c.address ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)' }}>
                        <MapPin size={14} />
                        {c.address}
                      </span>
                    ) : '-'}
                  </td>
                  <td>
                    <span className={`badge ${getGeneralStatusMeta(c.status).badge}`}>
                      {getGeneralStatusMeta(c.status).label}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                      <button
                        onClick={() => navigate(`/orders?customer_id=${c.customer_id}`)}
                        className="btn-icon"
                        title="Xem lịch sử đơn hàng của khách này"
                        style={{ color: 'var(--primary)' }}
                      >
                        <Receipt size={15} />
                      </button>
                      {canManage && (
                        <button
                          onClick={() => openEditModal(c)}
                          className="btn-icon"
                          title="Chỉnh sửa"
                        >
                          <Edit2 size={15} />
                        </button>
                      )}
                      {canDelete && (
                        <button
                          onClick={() => setDeleteId(c.customer_id)}
                          className="btn-icon delete"
                          title="Xóa khách hàng"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Add / Edit */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? 'Chỉnh sửa Khách Hàng' : 'Thêm Khách Hàng Mới'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Tên khách hàng *</label>
            <input
              type="text"
              className="form-input"
              placeholder="VD: Nguyễn Văn A..."
              value={formData.customer_name}
              onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Số điện thoại</label>
              <input
                type="text"
                className="form-input"
                placeholder="VD: 0901234567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="VD: khachhang@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Địa chỉ</label>
            <input
              type="text"
              className="form-input"
              placeholder="VD: 123 Lê Lợi, Quận 1..."
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Trạng thái</label>
            <select
              className="form-select"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="ACTIVE">Hoạt động</option>
              <option value="INACTIVE">Tạm ngưng</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="btn btn-secondary"
              disabled={formLoading}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={formLoading}
            >
              {formLoading ? 'Đang lưu...' : (editingCustomer ? 'Cập nhật' : 'Thêm mới')}
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xác nhận xóa khách hàng"
        message="Khách hàng đã có đơn đặt trong quá khứ sẽ được bảo vệ bởi ràng buộc Oracle."
        loading={deleteLoading}
      />
    </div>
  );
}
