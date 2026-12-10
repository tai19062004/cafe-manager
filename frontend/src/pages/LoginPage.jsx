import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginRequest, registerRequest } from "../redux/slices/authSlice.js";
import authApi from "../api/authApi.js";
import {
  getDefaultHomeRoute,
  ROLE_COLORS,
  ROLE_LABELS,
} from "../utils/permissions.js";
import { useToast } from "../context/ToastContext";
import { Coffee, LogIn, UserPlus, Database, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user, loading } = useSelector((state) => state.auth);
  const { showToast } = useToast();

  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [demoAccounts, setDemoAccounts] = useState([]);

  // Register state
  const [regForm, setRegForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    address: "",
    password: "",
  });

  useEffect(() => {
    if (token && user) {
      navigate(getDefaultHomeRoute(user.role), { replace: true });
    }
  }, [token, user, navigate]);

  useEffect(() => {
    let mounted = true;
    authApi
      .getDemoAccounts()
      .then((res) => {
        if (mounted && res.success && Array.isArray(res.data)) {
          setDemoAccounts(res.data);
        }
      })
      .catch(() => {
        // Ignore if backend is starting up
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      showToast("Vui lòng nhập đầy đủ tài khoản và mật khẩu.", "error");
      return;
    }

    dispatch(
      loginRequest({
        data: { identifier: identifier.trim(), password },
        onSuccess: (resData) => {
          const roleText =
            ROLE_LABELS[resData.user.role] || resData.user.position;
          showToast(`Xin chào ${resData.user.name} (${roleText})!`);
          navigate(getDefaultHomeRoute(resData.user.role), { replace: true });
        },
        onError: (msg) => showToast(msg, "error"),
      })
    );
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regForm.customer_name.trim()) {
      showToast("Vui lòng nhập họ và tên.", "error");
      return;
    }
    if (!regForm.phone.trim() && !regForm.email.trim()) {
      showToast("Vui lòng nhập Số điện thoại hoặc Email.", "error");
      return;
    }
    if (!regForm.password || regForm.password.length < 6) {
      showToast("Mật khẩu phải từ 6 ký tự trở lên.", "error");
      return;
    }

    dispatch(
      registerRequest({
        data: regForm,
        onSuccess: (resData) => {
          showToast(`Đăng ký thành công! Chào mừng ${resData.user.name}.`);
          navigate(getDefaultHomeRoute(resData.user.role), { replace: true });
        },
        onError: (msg) => showToast(msg, "error"),
      })
    );
  };

  const fillDemoAccount = (acc) => {
    setMode("login");
    setIdentifier(acc.identifier);
    setPassword("123456");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background:
          "linear-gradient(135deg, #1c1917 0%, #451a03 55%, #78350f 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          backgroundColor: "#fff",
          borderRadius: 16,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
          overflow: "hidden",
        }}
      >
        {/* Brand Banner */}
        <div
          style={{
            padding: "28px 28px 20px",
            backgroundColor: "#fafaf9",
            borderBottom: "1px solid var(--border)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "var(--primary)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
              boxShadow: "0 8px 16px -4px rgba(120, 53, 15, 0.4)",
            }}
          >
            <Coffee size={30} />
          </div>
          <h1
            style={{
              fontSize: "1.35rem",
              fontWeight: 800,
              color: "var(--text-main)",
            }}
          >
            Hệ Thống Quản Lý Quán Café
          </h1>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginTop: 6,
              padding: "4px 10px",
              borderRadius: 999,
              backgroundColor: "#fef3c7",
              color: "#92400e",
              fontSize: "0.75rem",
              fontWeight: 600,
            }}
          ></div>
        </div>

        {/* Tabs */}
        <div
          style={{ display: "flex", borderBottom: "1px solid var(--border)" }}
        >
          <button
            type="button"
            onClick={() => setMode("login")}
            style={{
              flex: 1,
              padding: "12px 16px",
              border: "none",
              background: mode === "login" ? "#fff" : "#f8fafc",
              borderBottom:
                mode === "login"
                  ? "2px solid var(--primary)"
                  : "2px solid transparent",
              fontWeight: 700,
              fontSize: "0.9rem",
              color: mode === "login" ? "var(--primary)" : "var(--text-muted)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <LogIn size={16} />
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            style={{
              flex: 1,
              padding: "12px 16px",
              border: "none",
              background: mode === "register" ? "#fff" : "#f8fafc",
              borderBottom:
                mode === "register"
                  ? "2px solid var(--primary)"
                  : "2px solid transparent",
              fontWeight: 700,
              fontSize: "0.9rem",
              color:
                mode === "register" ? "var(--primary)" : "var(--text-muted)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <UserPlus size={16} />
            Đăng ký Khách hàng
          </button>
        </div>

        {/* Form Content */}
        <div style={{ padding: 26 }}>
          {mode === "login" ? (
            <>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label">
                    Email hoặc Số điện thoại *
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="VD: tuan@cafe.com hoặc 0901234567"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Mật khẩu *</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Mật khẩu mặc định: 123456"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "11px 16px", marginTop: 4 }}
                  disabled={loading}
                >
                  {loading
                    ? "Đang xác thực với Oracle..."
                    : "Đăng nhập hệ thống"}
                </button>
              </form>

              {/* Quick Demo Account Selector */}
              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: "1px dashed var(--border)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.775rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 10,
                  }}
                >
                  <ShieldCheck size={14} color="var(--primary)" />
                  Chọn nhanh tài khoản theo phân quyền (Mật khẩu: 123456):
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {demoAccounts.length > 0 ? (
                    demoAccounts.map((acc) => {
                      const colors = ROLE_COLORS[acc.role] || {
                        bg: "#fef3c7",
                        color: "#92400e",
                      };
                      return (
                        <button
                          key={`${acc.role}-${acc.identifier}`}
                          type="button"
                          onClick={() => fillDemoAccount(acc)}
                          title={`${acc.name} (${acc.identifier})`}
                          style={{
                            padding: "5px 10px",
                            borderRadius: 999,
                            border: "1px solid var(--border)",
                            backgroundColor: colors.bg,
                            color: colors.color,
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {ROLE_LABELS[acc.role] || acc.label}
                        </button>
                      );
                    })
                  ) : (
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Đang tải danh sách tài khoản từ Oracle...
                    </span>
                  )}
                </div>
              </div>
            </>
          ) : (
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label className="form-label">Họ và tên *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="VD: Nguyễn Minh Khang"
                  value={regForm.customer_name}
                  onChange={(e) =>
                    setRegForm({ ...regForm, customer_name: e.target.value })
                  }
                  required
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <div className="form-group">
                  <label className="form-label">Số điện thoại *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="VD: 0909123456"
                    value={regForm.phone}
                    onChange={(e) =>
                      setRegForm({ ...regForm, phone: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="email@gmail.com"
                    value={regForm.email}
                    onChange={(e) =>
                      setRegForm({ ...regForm, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Địa chỉ</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Địa chỉ liên hệ..."
                  value={regForm.address}
                  onChange={(e) =>
                    setRegForm({ ...regForm, address: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Mật khẩu (tối thiểu 6 ký tự) *
                </label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Nhập mật khẩu..."
                  value={regForm.password}
                  onChange={(e) =>
                    setRegForm({ ...regForm, password: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", padding: "11px 16px", marginTop: 4 }}
                disabled={loading}
              >
                {loading ? "Đang tạo tài khoản..." : "Đăng ký & Vào đặt món"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
