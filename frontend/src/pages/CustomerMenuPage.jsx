import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProductsRequest } from '../redux/slices/productSlice.js';
import { fetchCategoriesRequest } from '../redux/slices/categorySlice.js';
import { fetchTablesRequest } from '../redux/slices/tableSlice.js';
import { createOrderRequest } from '../redux/slices/orderSlice.js';
import { useToast } from '../context/ToastContext';
import { ROLES } from '../utils/permissions.js';
import {
  Coffee,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Search,
  CheckCircle2,
} from 'lucide-react';

export default function CustomerMenuPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { products, loading } = useSelector((state) => state.product);
  const { categories } = useSelector((state) => state.category);
  const { tables } = useSelector((state) => state.table);
  const { showToast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [tableId, setTableId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchCategoriesRequest());
    dispatch(fetchTablesRequest());
    dispatch(fetchProductsRequest({ params: { status: 'ACTIVE' } }));
  }, [dispatch]);

  useEffect(() => {
    if (tables.length > 0 && !tableId) {
      const available = tables.find((t) => t.status === 'AVAILABLE') || tables.find((t) => t.status !== 'MAINTENANCE');
      if (available) setTableId(available.table_id);
    }
  }, [tables, tableId]);

  const filteredProducts = products.filter((p) => {
    if (p.status !== 'ACTIVE') return false;
    if (selectedCategory && Number(p.category_id) !== Number(selectedCategory)) return false;
    if (search.trim()) {
      const kw = search.trim().toLowerCase();
      return (
        p.product_name.toLowerCase().includes(kw) ||
        (p.category_name && p.category_name.toLowerCase().includes(kw))
      );
    }
    return true;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product_id === product.product_id);
      if (existing) {
        return prev.map((item) =>
          item.product_id === product.product_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product_id: product.product_id,
          product_name: product.product_name,
          price: Number(product.price),
          unit: product.unit || 'Ly',
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product_id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product_id !== productId));
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      showToast('Giỏ hàng đang trống. Vui lòng chọn món.', 'error');
      return;
    }
    if (!tableId) {
      showToast('Vui lòng chọn bàn ngồi hoặc quầy nhận món.', 'error');
      return;
    }

    setSubmitting(true);
    const payload = {
      table_id: Number(tableId),
      items: cart.map((c) => ({ product_id: c.product_id, quantity: c.quantity })),
      payment_method: paymentMethod,
      order_status: 'PENDING',
      payment_status: paymentMethod === 'TRANSFER' || paymentMethod === 'CARD' ? 'PAID' : 'PENDING',
    };

    dispatch(
      createOrderRequest({
        data: payload,
        onSuccess: (created) => {
          setSubmitting(false);
          setCart([]);
          showToast(`Đặt món thành công! Mã đơn #${created.order_id} đã được gửi tới quầy pha chế.`);
          if (user?.role === ROLES.CUSTOMER) {
            navigate('/my-orders');
          }
        },
        onError: (msg) => {
          setSubmitting(false);
          showToast(msg, 'error');
        },
      })
    );
  };

  const formatCurrency = (val) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);

  const usableTables = tables.filter((t) => t.status !== 'MAINTENANCE');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Thực Đơn & Đặt Món</h1>
          <p className="page-subtitle">
            Chọn đồ uống yêu thích, chọn bàn và gửi đơn trực tiếp tới quầy pha chế
          </p>
        </div>
      </div>

      <div className="menu-order-grid">
        {/* Left: Menu */}
        <div>
          {/* Filters */}
          <div className="filter-bar">
            <div className="search-box" style={{ flex: 1, minWidth: 220 }}>
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Tìm món đồ uống, bánh ngọt..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                onClick={() => setSelectedCategory('')}
                className={`btn btn-sm ${selectedCategory === '' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Tất cả
              </button>
              {categories.filter((c) => c.status === 'ACTIVE').map((cat) => (
                <button
                  key={cat.category_id}
                  onClick={() => setSelectedCategory(cat.category_id)}
                  className={`btn btn-sm ${Number(selectedCategory) === Number(cat.category_id) ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {cat.category_name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          {loading && products.length === 0 ? (
            <div className="state-container">
              <div className="spinner" />
              <p>Đang tải thực đơn...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="state-container" style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
              <Coffee size={40} color="var(--text-muted)" style={{ marginBottom: 10 }} />
              <p style={{ fontWeight: 600 }}>Không tìm thấy món phù hợp</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: 16
            }}>
              {filteredProducts.map((prod) => (
                <div
                  key={prod.product_id}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    padding: 16,
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                      <span className="badge badge-warning">{prod.category_name || 'Đồ uống'}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        ĐVT: {prod.unit || 'Ly'}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>
                      {prod.product_name}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', minHeight: 36 }}>
                      {prod.description || 'Hương vị thơm ngon đặc trưng của quán.'}
                    </p>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary)' }}>
                      {formatCurrency(prod.price)}
                    </span>
                    <button
                      onClick={() => addToCart(prod)}
                      className="btn btn-primary btn-sm"
                    >
                      <Plus size={14} /> Thêm
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Order Cart */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: 12,
          border: '1px solid var(--border)',
          padding: 20,
          boxShadow: 'var(--shadow-sm)',
          height: 'fit-content',
          position: 'sticky',
          top: 84,
        }}>
          <h3 style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            paddingBottom: 12,
            borderBottom: '1px solid var(--border)',
            marginBottom: 14,
          }}>
            <ShoppingCart size={18} color="var(--primary)" />
            Giỏ hàng của bạn ({cart.reduce((s, c) => s + c.quantity, 0)} món)
          </h3>

          <div className="form-group">
            <label className="form-label">Chọn bàn ngồi *</label>
            <select
              className="form-select"
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
            >
              {usableTables.map((t) => (
                <option key={t.table_id} value={t.table_id}>
                  {t.table_name} - {t.location || ''} ({t.status === 'AVAILABLE' ? 'Trống' : 'Đang có khách'})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Hình thức thanh toán</label>
            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="CASH">Tiền mặt tại quầy</option>
              <option value="TRANSFER">Chuyển khoản QR</option>
              <option value="CARD">Thẻ ngân hàng</option>
            </select>
          </div>

          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px 0', fontSize: '0.875rem' }}>
              Chưa có món nào trong giỏ hàng. Hãy bấm "+ Thêm" ở thực đơn bên trái.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, maxHeight: 280, overflowY: 'auto' }}>
              {cart.map((item) => (
                <div
                  key={item.product_id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '8px 10px',
                    borderRadius: 8,
                    backgroundColor: '#f8fafc',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.product_name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700 }}>
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <button
                      onClick={() => updateQuantity(item.product_id, -1)}
                      className="btn-icon"
                      style={{ padding: 4 }}
                    >
                      <Minus size={13} />
                    </button>
                    <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product_id, 1)}
                      className="btn-icon"
                      style={{ padding: 4 }}
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product_id)}
                      className="btn-icon delete"
                      style={{ padding: 4, marginLeft: 2 }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{
            padding: '12px 14px',
            borderRadius: 8,
            backgroundColor: 'var(--primary-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Tổng cộng:</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>
              {formatCurrency(totalAmount)}
            </span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="btn btn-primary"
            style={{ width: '100%', padding: '11px 16px' }}
            disabled={submitting || cart.length === 0}
          >
            <CheckCircle2 size={18} />
            <span>{submitting ? 'Đang gửi đơn...' : 'Đặt món ngay'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
