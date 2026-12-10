import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice.js";
import { clearNotifications } from "../redux/slices/notificationSlice.js";
import {
  canAccessRoute,
  ROLE_LABELS,
  ROLE_COLORS,
  ROLES,
} from "../utils/permissions.js";
import {
  LayoutDashboard,
  Coffee,
  Layers,
  Users,
  UserCheck,
  UtensilsCrossed,
  Receipt,
  CreditCard,
  Database,
  Flame,
  ShoppingBag,
  ClipboardList,
  LogOut,
  X,
} from "lucide-react";

const allMenuItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/barista", label: "Quầy Pha Chế", icon: Flame },
  { path: "/menu", label: "Thực Đơn & Đặt Món", icon: ShoppingBag },
  { path: "/my-orders", label: "Đơn Hàng Của Tôi", icon: ClipboardList },
  { path: "/tables", label: "Bàn café", icon: UtensilsCrossed },
  { path: "/orders", label: "Quản Lý Đơn Hàng", icon: Receipt },
  { path: "/products", label: "Sản phẩm", icon: Coffee },
  { path: "/categories", label: "Danh mục món", icon: Layers },
  { path: "/customers", label: "Khách hàng", icon: Users },
  { path: "/employees", label: "Nhân viên", icon: UserCheck },
  { path: "/payments", label: "Thanh toán", icon: CreditCard },
];

export default function Sidebar({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { counts } = useSelector((state) => state.notification);

  const visibleItems = allMenuItems.filter((item) =>
    user?.role ? canAccessRoute(user.role, item.path) : false
  );

  const getBadgeForMenu = (path) => {
    if (!counts) return 0;
    if (path === "/barista") {
      return (counts.pending_count || 0) + (counts.preparing_count || 0);
    }
    if (path === "/orders") {
      if (user?.role === ROLES.WAITER) return counts.ready_count || 0;
      if (user?.role === ROLES.CASHIER)
        return (counts.ready_count || 0) + (counts.unpaid_count || 0);
      return (counts.ready_count || 0) + (counts.pending_count || 0);
    }
    if (path === "/my-orders") {
      return (
        (counts.pending_count || 0) +
        (counts.preparing_count || 0) +
        (counts.ready_count || 0)
      );
    }
    return 0;
  };

  const handleLogout = () => {
    dispatch(clearNotifications());
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const roleColor = ROLE_COLORS[user?.role] || {
    bg: "#fef3c7",
    color: "#92400e",
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        {/* Brand Header */}
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: "#b45309",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: "bold",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.2)",
              }}
            >
              <Coffee size={24} />
            </div>
            <div>
              <h2
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.02em",
                }}
              >
                Café Manager
              </h2>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  marginTop: 2,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#22c55e",
                  }}
                />
                <span style={{ fontSize: "0.725rem", color: "#a8a29e" }}>
                  Đã kết nối
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mobile-close-btn"
            aria-label="Đóng menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Info Card */}
        {user && (
          <div
            style={{
              margin: "12px 12px 4px",
              padding: "12px 14px",
              borderRadius: 10,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <div
              style={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "#fff",
                marginBottom: 4,
              }}
            >
              {user.name}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
              }}
            >
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  backgroundColor: roleColor.bg,
                  color: roleColor.color,
                }}
              >
                {ROLE_LABELS[user.role] || user.role}
              </span>
              <span style={{ fontSize: "0.7rem", color: "#a8a29e" }}>
                Mã #{user.id}
              </span>
            </div>
          </div>
        )}

        {/* Navigation list */}
        <nav style={{ flex: 1, padding: "12px", overflowY: "auto" }}>
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#78716c",
              padding: "0 12px 8px",
            }}
          >
            Chức năng theo quyền
          </p>

          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {visibleItems.map((item) => {
              const Icon = item.icon;
              const badge = getBadgeForMenu(item.path);
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    style={({ isActive }) => ({
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "10px 14px",
                      borderRadius: 8,
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      color: isActive ? "#fff" : "#d6d3d1",
                      backgroundColor: isActive
                        ? "var(--sidebar-active)"
                        : "transparent",
                      transition: "all 0.15s ease",
                    })}
                  >
                    <span
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <Icon size={19} />
                      <span>{item.label}</span>
                    </span>
                    {badge > 0 && (
                      <span
                        style={{
                          minWidth: 20,
                          height: 20,
                          padding: "0 6px",
                          borderRadius: 999,
                          backgroundColor: "#dc2626",
                          color: "#fff",
                          fontSize: "0.7rem",
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {badge}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Schema Info & Logout */}
        <div
          style={{
            padding: "14px 16px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            backgroundColor: "#141210",
            fontSize: "0.775rem",
            color: "#a8a29e",
          }}
        >
          <button
            type="button"
            onClick={handleLogout}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid rgba(239, 68, 68, 0.35)",
              backgroundColor: "rgba(239, 68, 68, 0.12)",
              color: "#fca5a5",
              fontSize: "0.825rem",
              fontWeight: 600,
              cursor: "pointer",
              marginBottom: 12,
            }}
          >
            <LogOut size={15} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>
    </>
  );
}
