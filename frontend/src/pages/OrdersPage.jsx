import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  fetchOrdersRequest,
  markOrderPaidRequest,
  updateOrderStatusRequest,
  deleteOrderRequest,
} from '../redux/slices/orderSlice.js';
import { hasPermission } from '../utils/permissions.js';
import {
  getOrderStatusMeta,
  getPaymentStatusMeta,
  getPaymentMethodLabel,
} from '../utils/labels.js';
import CreateOrderModal from './CreateOrderModal';
import OrderDetailModal from './OrderDetailModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastContext';
import {
  Plus,
  Receipt,
  Eye,
  XCircle,
  Trash2,
  CheckCircle2,
  DollarSign,
  X,
} from 'lucide-react';

export default function OrdersPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useSelector((state) => state.auth);
  const { orders, loading } = useSelector((state) => state.order);
  const { showToast } = useToast();

  const canCreate = hasPermission(user?.role, 'CREATE_ORDER');
  const canCompleteOrCancel = hasPermission(user?.role, 'COMPLETE_OR_CANCEL_ORDER');
  const canDelete = hasPermission(user?.role, 'DELETE_ORDER');

  const tableIdParam = searchParams.get('table_id') || '';
  const customerIdParam = searchParams.get('customer_id') || '';
  const [statusFilter, setStatusFilter] = useState('');

  // Modals
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewDetailId, setViewDetailId] = useState(null);

  // Action confirms
  const [payId, setPayId] = useState(null);
  const [payLoading, setPayLoading] = useState(false);

  const [cancelId, setCancelId] = useState(null);
  const [cancelLoading, setCancelLoading] = useState(false);

  const [completeId, setCompleteId] = useState(null);
  const [completeLoading, setCompleteLoading] = useState(false);

  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchOrders = () => {
    const params = {};
    if (statusFilter) params.status = statusFilter;
    if (tableIdParam) params.table_id = tableIdParam;
    if (customerIdParam) params.customer_id = customerIdParam;

    dispatch(
      fetchOrdersRequest({
        params,
        onError: (msg) => showToast(msg, 'error'),
      })
    );
  };

  useEffect(() => {
    fetchOrders();
  }, [dispatch, statusFilter, tableIdParam, customerIdParam]);

  const handleMarkPaid = () => {
    if (!payId) return;
    setPayLoading(true);
    dispatch(
      markOrderPaidRequest({
        id: payId,
        onSuccess: () => {
          setPayLoading(false);
          setPayId(null);
          showToast(`Đã xác nhận thu tiền cho đơn #${payId}!`);
          fetchOrders();
        },
        onError: (msg) => {
          setPayLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  const handleCompleteOrder = () => {
    if (!completeId) return;
    setCompleteLoading(true);
    dispatch(
      updateOrderStatusRequest({
        id: completeId,
        status: 'COMPLETED',
        onSuccess: () => {
          setCompleteLoading(false);
          setCompleteId(null);
          showToast('Đã hoàn tất đơn hàng và giải phóng bàn trống!');
          fetchOrders();
        },
        onError: (msg) => {
          setCompleteLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  const handleCancelOrder = () => {
    if (!cancelId) return;
    setCancelLoading(true);
    dispatch(
      updateOrderStatusRequest({
        id: cancelId,
        status: 'CANCELLED',
        onSuccess: () => {
          setCancelLoading(false);
          setCancelId(null);
          showToast('Đã hủy đơn hàng thành công. Thanh toán & bàn đã được đồng bộ.');
          fetchOrders();
        },
        onError: (msg) => {
          setCancelLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  const handleDeleteOrder = () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    dispatch(
      deleteOrderRequest({
        id: deleteId,
        onSuccess: () => {
          setDeleteLoading(false);
          setDeleteId(null);
          showToast('Đã xóa đơn hàng khỏi cơ sở dữ liệu Oracle.');
        },
        onError: (msg) => {
          setDeleteLoading(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Đơn hàng</h1>
          <p className="page-subtitle">
            Quy trình chuẩn: Chờ pha chế → Đang pha chế → Đã xong món → Hoàn tất & Trả bàn
          </p>
        </div>
        {canCreate && (
          <button onClick={() => setIsCreateOpen(true)} className="btn btn-primary">
            <Plus size={18} />
            <span>Tạo đơn gọi món mới</span>
          </button>
        )}
      </div>

      {/* Active URL Query Filter Indicator */}
      {(tableIdParam || customerIdParam) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 14,
          padding: '8px 14px',
          backgroundColor: 'var(--primary-light)',
          borderRadius: 8,
          width: 'fit-content',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--primary)',
        }}>
          <span>
            Đang lọc: {tableIdParam ? `Bàn #${tableIdParam}` : ''} {customerIdParam ? `Khách hàng #${customerIdParam}` : ''}
          </span>
          <button
            onClick={() => setSearchParams({})}
            className="btn-icon"
            style={{ border: 'none', padding: 2, color: 'var(--primary)' }}
            title="Xóa bộ lọc"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {[
          { key: '', label: `Tất cả (${orders.length})` },
          { key: 'PENDING', label: 'Chờ pha chế' },
          { key: 'PREPARING', label: 'Đang pha chế' },
          { key: 'READY', label: 'Đã xong món' },
          { key: 'COMPLETED', label: 'Hoàn tất' },
          { key: 'CANCELLED', label: 'Đã hủy' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusFilter(t.key)}
            className={`btn ${statusFilter === t.key ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      {loading && orders.length === 0 ? (
        <div className="state-container">
          <div className="spinner" />
          <p>Đang tải danh sách đơn hàng...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
          <Receipt size={40} color="var(--text-muted)" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 600 }}>Chưa có đơn hàng nào</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Mã Đơn</th>
                <th>Khách Hàng</th>
                <th>Bàn Café</th>
                <th>Nhân Viên</th>
                <th>Thời Gian Đặt</th>
                <th>Tổng Tiền</th>
                <th>Thanh Toán</th>
                <th>Trạng Thái Đơn</th>
                <th style={{ textAlign: 'center', width: 175 }}>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const orderMeta = getOrderStatusMeta(order.status);
                const payMeta = getPaymentStatusMeta(order.payment_status || 'PENDING');
                return (
                  <tr key={order.order_id}>
                    <td style={{ fontWeight: 700 }}>#{order.order_id}</td>
                    <td>
                      <span style={{ fontWeight: 600 }}>
                        {order.customer_name || 'Khách vãng lai'}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-info">{order.table_name}</span>
                    </td>
                    <td>{order.employee_name}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.825rem' }}>
                      {order.order_date}
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.925rem' }}>
                      {formatCurrency(order.total_amount)}
                    </td>
                    <td>
                      <span className={`badge ${payMeta.badge}`}>
                        {getPaymentMethodLabel(order.payment_method)} • {payMeta.label}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${orderMeta.badge}`}>
                        {orderMeta.label}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                        <button
                          onClick={() => setViewDetailId(order.order_id)}
                          className="btn-icon"
                          title="Xem chi tiết & In hóa đơn"
                        >
                          <Eye size={15} />
                        </button>

                        {/* Nút Thu tiền: cho phép thu tiền riêng khi chưa thanh toán, không kết thúc pha chế */}
                        {canCompleteOrCancel && order.status !== 'CANCELLED' && order.payment_status === 'PENDING' && (
                          <button
                            onClick={() => setPayId(order.order_id)}
                            className="btn-icon"
                            title="Xác nhận đã thu tiền"
                            style={{ color: '#0284c7', borderColor: '#bae6fd', backgroundColor: '#f0f9ff' }}
                          >
                            <DollarSign size={15} />
                          </button>
                        )}

                        {/* Nút Hoàn tất & Trả bàn: CHỈ hiện khi Pha chế đã báo Đã xong món (READY) */}
                        {canCompleteOrCancel && order.status === 'READY' && (
                          <button
                            onClick={() => setCompleteId(order.order_id)}
                            className="btn-icon"
                            title="Hoàn tất đơn & Trả bàn trống"
                            style={{ color: '#16a34a', borderColor: '#bbf7d0', backgroundColor: '#f0fdf4' }}
                          >
                            <CheckCircle2 size={15} />
                          </button>
                        )}

                        {canCompleteOrCancel && !['CANCELLED', 'COMPLETED'].includes(order.status) && (
                          <button
                            onClick={() => setCancelId(order.order_id)}
                            className="btn-icon"
                            title="Hủy đơn hàng"
                            style={{ color: 'var(--warning)' }}
                          >
                            <XCircle size={15} />
                          </button>
                        )}

                        {canDelete && (
                          <button
                            onClick={() => setDeleteId(order.order_id)}
                            className="btn-icon delete"
                            title="Xóa đơn hàng"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Order Modal */}
      <CreateOrderModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onOrderCreated={fetchOrders}
      />

      {/* View Detail Modal */}
      <OrderDetailModal
        isOpen={!!viewDetailId}
        onClose={() => setViewDetailId(null)}
        orderId={viewDetailId}
      />

      {/* Mark Paid Confirm */}
      <ConfirmDialog
        isOpen={!!payId}
        onClose={() => setPayId(null)}
        onConfirm={handleMarkPaid}
        title="Xác nhận đã thu tiền"
        message={`Xác nhận khách đã thanh toán đủ cho đơn #${payId}? Quầy pha chế vẫn tiếp tục làm món nếu đơn chưa xong.`}
        confirmText="Đã thu tiền"
        loading={payLoading}
      />

      {/* Complete Order Confirm */}
      <ConfirmDialog
        isOpen={!!completeId}
        onClose={() => setCompleteId(null)}
        onConfirm={handleCompleteOrder}
        title="Hoàn tất đơn & Trả bàn"
        message={`Xác nhận đơn #${completeId} đã phục vụ xong và thanh toán đầy đủ? Bàn sẽ được giải phóng về trạng thái Bàn trống.`}
        confirmText="Hoàn tất & Trả bàn"
        loading={completeLoading}
      />

      {/* Cancel Order Confirm */}
      <ConfirmDialog
        isOpen={!!cancelId}
        onClose={() => setCancelId(null)}
        onConfirm={handleCancelOrder}
        title="Xác nhận hủy đơn hàng"
        message={`Bạn có chắc muốn hủy đơn hàng #${cancelId}? Trạng thái đơn & thanh toán sẽ chuyển sang Đã hủy và bàn sẽ được giải phóng.`}
        confirmText="Xác nhận hủy đơn"
        loading={cancelLoading}
      />

      {/* Delete Order Confirm */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteOrder}
        title="Xác nhận xóa đơn hàng"
        message={`Xóa đơn hàng #${deleteId} sẽ xóa toàn bộ dữ liệu chi tiết món và thanh toán liên quan trong Oracle.`}
        confirmText="Xóa vĩnh viễn"
        loading={deleteLoading}
      />
    </div>
  );
}
