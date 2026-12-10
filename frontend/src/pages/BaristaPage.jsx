import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrdersRequest, updateOrderStatusRequest } from '../redux/slices/orderSlice.js';
import { useToast } from '../context/ToastContext';
import { getOrderStatusMeta } from '../utils/labels.js';
import { Coffee, Clock, CheckCircle2, Flame, RefreshCw, UtensilsCrossed } from 'lucide-react';

export default function BaristaPage() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);
  const { showToast } = useToast();

  const [tab, setTab] = useState('ACTIVE'); // 'ACTIVE' | 'PENDING' | 'PREPARING' | 'READY'
  const [updatingId, setUpdatingId] = useState(null);

  const fetchQueue = () => {
    const params = { include_items: 'true' };
    if (tab === 'ACTIVE') {
      params.active_only = 'true';
    } else {
      params.status = tab;
    }
    dispatch(
      fetchOrdersRequest({
        params,
        onError: (msg) => showToast(msg, 'error'),
      })
    );
  };

  useEffect(() => {
    fetchQueue();
  }, [dispatch, tab]);

  const handleStatusChange = (orderId, nextStatus, label) => {
    setUpdatingId(orderId);
    dispatch(
      updateOrderStatusRequest({
        id: orderId,
        status: nextStatus,
        onSuccess: () => {
          setUpdatingId(null);
          showToast(`Đơn #${orderId}: ${label}`);
          fetchQueue();
        },
        onError: (msg) => {
          setUpdatingId(null);
          showToast(msg, 'error');
        },
      })
    );
  };

  const getStatusInfo = (status) => {
    const meta = getOrderStatusMeta(status);
    switch (status) {
      case 'PENDING':
        return { ...meta, border: '#f59e0b' };
      case 'PREPARING':
        return { ...meta, border: '#0284c7' };
      case 'READY':
        return { ...meta, border: '#16a34a' };
      default:
        return { ...meta, border: 'var(--border)' };
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Màn Hình Pha Chế (Barista Queue)</h1>
          <p className="page-subtitle">
            Theo dõi các đơn đồ uống đang chờ làm và cập nhật tiến độ phục vụ theo thời gian thực
          </p>
        </div>
        <button onClick={fetchQueue} className="btn btn-secondary" disabled={loading}>
          <RefreshCw size={16} />
          <span>Làm mới hàng chờ</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 22, flexWrap: 'wrap' }}>
        <button
          onClick={() => setTab('ACTIVE')}
          className={`btn ${tab === 'ACTIVE' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          Tất cả cần xử lý ({orders.length})
        </button>
        <button
          onClick={() => setTab('PENDING')}
          className={`btn ${tab === 'PENDING' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          Chờ pha chế
        </button>
        <button
          onClick={() => setTab('PREPARING')}
          className={`btn ${tab === 'PREPARING' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          Đang pha chế
        </button>
        <button
          onClick={() => setTab('READY')}
          className={`btn ${tab === 'READY' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          Đã xong món
        </button>
      </div>

      {loading && orders.length === 0 ? (
        <div className="state-container">
          <div className="spinner" />
          <p>Đang tải hàng chờ pha chế từ Oracle...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
          <Coffee size={42} color="var(--text-muted)" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>Hiện không có đơn nào cần pha chế</p>
          <p style={{ fontSize: '0.85rem' }}>Khi nhân viên hoặc khách hàng đặt đơn mới, phiếu món sẽ xuất hiện tại đây.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 18
        }}>
          {orders.map((order) => {
            const info = getStatusInfo(order.status);
            return (
              <div
                key={order.order_id}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 12,
                  border: `2px solid ${info.border}`,
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                }}
              >
                <div>
                  {/* Card Top */}
                  <div style={{
                    padding: '14px 18px',
                    backgroundColor: '#fafaf9',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <div>
                      <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>
                        Đơn #{order.order_id}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <UtensilsCrossed size={13} />
                        <b>{order.table_name}</b>
                        <span>•</span>
                        <Clock size={13} />
                        <span>{order.order_date?.slice(11, 16) || order.order_date}</span>
                      </div>
                    </div>
                    <span className={`badge ${info.badge}`}>{info.label}</span>
                  </div>

                  {/* Items List */}
                  <div style={{ padding: '14px 18px' }}>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                      Khách: <b>{order.customer_name || 'Khách vãng lai'}</b>
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {(order.items || []).map((item, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 10px',
                            borderRadius: 8,
                            backgroundColor: '#f8fafc',
                            border: '1px solid var(--border)',
                            fontSize: '0.88rem',
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{item.product_name}</span>
                          <span style={{
                            padding: '2px 10px',
                            borderRadius: 999,
                            backgroundColor: 'var(--primary-light)',
                            color: 'var(--primary)',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                          }}>
                            x{item.quantity} {item.unit || 'ly'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div style={{
                  padding: '12px 18px',
                  borderTop: '1px solid var(--border)',
                  backgroundColor: '#fafaf9',
                  display: 'flex',
                  gap: 8,
                  justifyContent: 'flex-end',
                }}>
                  {order.status === 'PENDING' && (
                    <button
                      onClick={() => handleStatusChange(order.order_id, 'PREPARING', 'Đã nhận làm món')}
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      disabled={updatingId === order.order_id}
                    >
                      <Flame size={16} />
                      <span>{updatingId === order.order_id ? 'Đang cập nhật...' : 'Bắt đầu pha chế'}</span>
                    </button>
                  )}
                  {order.status === 'PREPARING' && (
                    <button
                      onClick={() => handleStatusChange(order.order_id, 'READY', 'Đã pha chế xong')}
                      className="btn btn-primary"
                      style={{ width: '100%', backgroundColor: '#16a34a' }}
                      disabled={updatingId === order.order_id}
                    >
                      <CheckCircle2 size={16} />
                      <span>{updatingId === order.order_id ? 'Đang cập nhật...' : 'Hoàn thành món'}</span>
                    </button>
                  )}
                  {order.status === 'READY' && (
                    <span style={{ fontSize: '0.82rem', color: '#16a34a', fontWeight: 700, width: '100%', textAlign: 'center' }}>
                      ✓ Sẵn sàng mang ra bàn / chờ thu ngân hoàn tất
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
