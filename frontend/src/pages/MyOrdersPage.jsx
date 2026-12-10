import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchOrdersRequest } from '../redux/slices/orderSlice.js';
import OrderDetailModal from './OrderDetailModal';
import { useToast } from '../context/ToastContext';
import {
  getOrderStatusMeta,
  getPaymentStatusMeta,
  getPaymentMethodLabel,
} from '../utils/labels.js';
import { Receipt, Eye, RefreshCw, Coffee } from 'lucide-react';

export default function MyOrdersPage() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);
  const { showToast } = useToast();

  const [viewDetailId, setViewDetailId] = useState(null);

  const fetchMyOrders = () => {
    dispatch(
      fetchOrdersRequest({
        params: { include_items: 'true' },
        onError: (msg) => showToast(msg, 'error'),
      })
    );
  };

  useEffect(() => {
    fetchMyOrders();
  }, [dispatch]);

  const formatCurrency = (val) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Đơn Hàng Của Tôi</h1>
          <p className="page-subtitle">Theo dõi trạng thái pha chế và lịch sử gọi món của bạn</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={fetchMyOrders} className="btn btn-secondary" disabled={loading}>
            <RefreshCw size={16} />
            <span>Cập nhật trạng thái</span>
          </button>
          <Link to="/menu" className="btn btn-primary">
            <Coffee size={16} />
            <span>Đặt thêm món</span>
          </Link>
        </div>
      </div>

      {loading && orders.length === 0 ? (
        <div className="state-container">
          <div className="spinner" />
          <p>Đang tải danh sách đơn hàng của bạn...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
          <Receipt size={42} color="var(--text-muted)" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 700 }}>Bạn chưa có đơn hàng nào</p>
          <Link to="/menu" className="btn btn-primary" style={{ marginTop: 12 }}>
            Xem Thực đơn & Đặt món ngay
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã Đơn</th>
                <th>Bàn</th>
                <th>Thời Gian Đặt</th>
                <th>Món Đã Gọi</th>
                <th>Tổng Tiền</th>
                <th>Thanh Toán</th>
                <th>Trạng Thái Đơn</th>
                <th style={{ textAlign: 'center' }}>Chi Tiết</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const st = getOrderStatusMeta(order.status);
                const payMeta = getPaymentStatusMeta(order.payment_status || 'PENDING');
                return (
                  <tr key={order.order_id}>
                    <td style={{ fontWeight: 700 }}>#{order.order_id}</td>
                    <td>
                      <span className="badge badge-info">{order.table_name}</span>
                    </td>
                    <td style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                      {order.order_date}
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {(order.items || []).length > 0
                        ? order.items.map((it) => `${it.product_name} (x${it.quantity})`).join(', ')
                        : 'Bấm xem chi tiết'}
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>
                      {formatCurrency(order.total_amount)}
                    </td>
                    <td>
                      <span className={`badge ${payMeta.badge}`}>
                        {getPaymentMethodLabel(order.payment_method)} • {payMeta.label}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${st.badge}`}>{st.label}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => setViewDetailId(order.order_id)}
                        className="btn-icon"
                        title="Xem hóa đơn chi tiết"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <OrderDetailModal
        isOpen={!!viewDetailId}
        onClose={() => setViewDetailId(null)}
        orderId={viewDetailId}
      />
    </div>
  );
}
