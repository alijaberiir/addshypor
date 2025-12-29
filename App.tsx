import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import PostAd from './pages/PostAd';
import Categories from './pages/Categories';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Plans from './pages/Plans';
import ChatList from './pages/ChatList';
import ChatDetail from './pages/ChatDetail';
import Auctions from './pages/Auctions';
import AllShops from './pages/AllShops';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { Loader2 } from 'lucide-react';

// Profile Sub-pages
import MyAds from './pages/profile/MyAds';
import EditAd from './pages/profile/EditAd';
import Favorites from './pages/profile/Favorites';
import Payments from './pages/profile/Payments';
import Support from './pages/profile/Support';
import Settings from './pages/profile/Settings';
import EditProfile from './pages/profile/EditProfile';
import Wallet from './pages/profile/Wallet';
import Referral from './pages/profile/Referral';

// Shop Pages
import ShopRegister from './pages/shop/ShopRegister';
import ShopDashboard from './pages/shop/ShopDashboard';
import ShopOrders from './pages/shop/ShopOrders';
import ShopSettings from './pages/shop/ShopSettings';
import PublicShopProfile from './pages/shop/PublicShopProfile';

// Preloader Component
const Preloader: React.FC = () => (
  <div className="fixed inset-0 z-[9999] bg-white dark:bg-black flex flex-col items-center justify-center transition-opacity duration-500">
    <div className="relative flex items-center justify-center mb-4">
      <div className="absolute w-20 h-20 bg-blue-500/20 rounded-full animate-ping"></div>
      <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center z-10 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-white">
          <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10z"></path>
          <path d="M8 12h8"></path>
          <path d="M12 8v8"></path>
        </svg>
      </div>
    </div>
    <div className="flex items-center gap-2 text-slate-400 text-sm font-medium tracking-widest uppercase">
       <Loader2 className="animate-spin" size={14}/>
       Loading
    </div>
  </div>
);

// Wrapper to conditionally render bottom nav
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNavPaths = ['/post', '/product', '/profile/', '/plans', '/shop/', '/shops'];
  const isChatDetail = location.pathname.startsWith('/chat/') && location.pathname.length > 6;
  const isProfileSubPage = location.pathname.startsWith('/profile/');
  const isShopPage = location.pathname.startsWith('/shop/');
  
  const shouldHideNav = hideNavPaths.some(path => location.pathname.startsWith(path)) || isChatDetail || isProfileSubPage || isShopPage;

  return (
    <div className="bg-apple-bg dark:bg-slate-950 min-h-screen text-right font-sans antialiased text-slate-900 dark:text-slate-100 selection:bg-apple-blue selection:text-white transition-colors duration-300">
      <div className="mx-auto w-full">
        {children}
      </div>
      {!shouldHideNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <AuthProvider>
      <ToastProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/auctions" element={<Auctions />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/post" element={<PostAd />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/chat" element={<ChatList />} />
              <Route path="/chat/:id" element={<ChatDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              
              {/* Profile Sub Routes */}
              <Route path="/profile/my-ads" element={<MyAds />} />
              <Route path="/profile/edit-ad/:id" element={<EditAd />} />
              <Route path="/profile/favorites" element={<Favorites />} />
              <Route path="/profile/payments" element={<Payments />} />
              <Route path="/profile/support" element={<Support />} />
              <Route path="/profile/settings" element={<Settings />} />
              <Route path="/profile/edit-profile" element={<EditProfile />} />
              <Route path="/profile/wallet" element={<Wallet />} />
              <Route path="/profile/referral" element={<Referral />} />

              {/* Shop Routes */}
              <Route path="/shops" element={<AllShops />} />
              <Route path="/shop/register" element={<ShopRegister />} />
              <Route path="/shop/dashboard" element={<ShopDashboard />} />
              <Route path="/shop/orders" element={<ShopOrders />} />
              <Route path="/shop/settings" element={<ShopSettings />} />
              <Route path="/shop/view/:id" element={<PublicShopProfile />} />
            </Routes>
          </Layout>
        </HashRouter>
      </ToastProvider>
    </AuthProvider>
  );
};

export default App;