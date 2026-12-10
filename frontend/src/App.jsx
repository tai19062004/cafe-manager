import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ToastProvider } from './context/ToastContext';
import { fetchMeRequest } from './redux/slices/authSlice.js';
import { ROUTE_PERMISSIONS, getDefaultHomeRoute } from './utils/permissions.js';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BaristaPage from './pages/BaristaPage';
import CustomerMenuPage from './pages/CustomerMenuPage';
import MyOrdersPage from './pages/MyOrdersPage';
import ProductsPage from './pages/ProductsPage';
import CategoriesPage from './pages/CategoriesPage';
import CustomersPage from './pages/CustomersPage';
import EmployeesPage from './pages/EmployeesPage';
import TablesPage from './pages/TablesPage';
import OrdersPage from './pages/OrdersPage';
import PaymentsPage from './pages/PaymentsPage';

function HomeRedirect() {
  const { token, user } = useSelector((state) => state.auth);
  if (!token || !user) return <Navigate to="/login" replace />;
  return <Navigate to={getDefaultHomeRoute(user.role)} replace />;
}

function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      dispatch(fetchMeRequest());
    }
  }, [dispatch, token]);

  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<HomeRedirect />} />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/dashboard']}>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="barista"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/barista']}>
                  <BaristaPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="menu"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/menu']}>
                  <CustomerMenuPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-orders"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/my-orders']}>
                  <MyOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="products"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/products']}>
                  <ProductsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="categories"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/categories']}>
                  <CategoriesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="customers"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/customers']}>
                  <CustomersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="employees"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/employees']}>
                  <EmployeesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="tables"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/tables']}>
                  <TablesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="orders"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/orders']}>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="payments"
              element={
                <ProtectedRoute allowedRoles={ROUTE_PERMISSIONS['/payments']}>
                  <PaymentsPage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
