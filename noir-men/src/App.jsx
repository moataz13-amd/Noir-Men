import React, { Suspense, lazy } from 'react';
import { Routes, Route, Outlet, useLocation, useParams } from 'react-router-dom';
import { Header, Footer, CartDrawer } from './components/layout/StoreLayout';
import { ScrollToTop, Toasts } from './components/ui/UI';
import { useStore } from './context/StoreContext';

const Home        = lazy(() => import('./pages/customer/Home'));
const ShopPage    = lazy(() => import('./pages/customer/Shop'));
const CategoryPage = lazy(() => import('./pages/customer/Shop').then((m) => ({ default: m.CategoryPage })));
const SearchPage  = lazy(() => import('./pages/customer/Search'));
const Product     = lazy(() => import('./pages/customer/Product'));
const Cart        = lazy(() => import('./pages/customer/Cart'));
const Checkout    = lazy(() => import('./pages/customer/Checkout'));
const OrderSuccess= lazy(() => import('./pages/customer/OrderSuccess'));
const Wishlist    = lazy(() => import('./pages/customer/Wishlist'));
const Account     = lazy(() => import('./pages/customer/Account'));
const AccountOrders = lazy(() => import('./pages/customer/Account').then((m) => ({ default: m.AccountOrderDetail })));
const Auth        = lazy(() => import('./pages/customer/Auth'));
const AboutPage   = lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.ContactPage })));
const FaqPage     = lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.FaqPage })));
const ShippingPage= lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.ShippingPage })));
const LegalPage   = lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.LegalPage })));
const NotFoundPage= lazy(() => import('./pages/customer/Info').then((m) => ({ default: m.NotFoundPage })));

const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const Dashboard   = lazy(() => import('./pages/admin/Dashboard'));
const Analytics   = lazy(() => import('./pages/admin/Analytics'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts').then((m) => ({ default: m.AdminProducts })));
const AdminProductForm = lazy(() => import('./pages/admin/AdminProducts').then((m) => ({ default: m.AdminProductForm })));
const AdminCategories = lazy(() => import('./pages/admin/AdminCatalog').then((m) => ({ default: m.AdminCategories })));
const AdminInventory  = lazy(() => import('./pages/admin/AdminCatalog').then((m) => ({ default: m.AdminInventory })));
const AdminCoupons    = lazy(() => import('./pages/admin/AdminCatalog').then((m) => ({ default: m.AdminCoupons })));
const AdminReviews    = lazy(() => import('./pages/admin/AdminCatalog').then((m) => ({ default: m.AdminReviews })));
const AdminContent    = lazy(() => import('./pages/admin/AdminCatalog').then((m) => ({ default: m.AdminContent })));
const AdminOrders     = lazy(() => import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrders })));
const AdminOrderDetail = lazy(() => import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrderDetail })));
const AdminCustomers  = lazy(() => import('./pages/admin/AdminCustomers').then((m) => ({ default: m.AdminCustomers })));
const AdminCustomerDetail = lazy(() => import('./pages/admin/AdminCustomers').then((m) => ({ default: m.AdminCustomerDetail })));
const AdminSettings   = lazy(() => import('./pages/admin/AdminMisc').then((m) => ({ default: m.AdminSettings })));
const AdminUsers      = lazy(() => import('./pages/admin/AdminMisc').then((m) => ({ default: m.AdminUsers })));

const loader = (
  <div style={{ display: 'flex', minHeight: '60vh', alignItems: 'center', justifyContent: 'center' }}>
    <div className="spinner" />
  </div>
);

function ProductFormRoute() {
  const { slug } = useParams();
  const { getProductBySlug } = useStore();
  return <AdminProductForm product={getProductBySlug(slug)} />;
}

function StoreShell() {
  const location = useLocation();
  return (
    <>
      <Header />
      <main className="page-wrap" style={{ minHeight: '100vh' }} key={location.pathname}>
        <Outlet />
      </main>
      <CartDrawer />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={loader}>
        <Routes>
          {/* ---- Customer ---- */}
          <Route element={<StoreShell />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="category/:category" element={<CategoryPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="product/:slug" element={<Product />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-success/:id" element={<OrderSuccess />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="account" element={<Account />} />
            <Route path="account/:tab" element={<Account />} />
            <Route path="account/orders/:id" element={<AccountOrders />} />
            <Route path="login" element={<Auth />} />
            <Route path="register" element={<Auth />} />
            <Route path="forgot-password" element={<Auth />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="faq" element={<FaqPage />} />
            <Route path="shipping-returns" element={<ShippingPage />} />
            <Route path="privacy" element={<LegalPage title="Privacy policy" />} />
            <Route path="terms" element={<LegalPage title="Terms of service" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ---- Admin ---- */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/new" element={<AdminProductForm />} />
            <Route path="products/:slug/edit" element={<ProductFormRoute />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<AdminOrderDetail />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="customers/:id" element={<AdminCustomerDetail />} />
            <Route path="coupons" element={<AdminCoupons />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </Suspense>
      <Toasts />
    </>
  );
}