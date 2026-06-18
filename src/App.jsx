import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./hooks/useCart";
import { WishlistProvider } from "./hooks/useWishlist";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import LatestPage from "./pages/LatestPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import WishlistPage from "./pages/WishlistPage";
import AccountPage from "./pages/AccountPage";
import { Toaster } from "react-hot-toast";
import TermsAndConditionsPage from "./pages/TermsAndConsditionPage";
import InquiryForm from "./components/modals/InquiryForm";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import TrendingPage from "./pages/TrendingPage";

function App() {
  return (
    <>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />
          <Header />
          <Toaster position="top-right" reverseOrder={false} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/inquiry" element={<InquiryForm />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/page/about-us" element={<AboutPage />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditionsPage />}
            />
            <Route path="/latest" element={<LatestPage />} />
            <Route path="/page/contact-us" element={<ContactPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Routes>
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </>
  );
}

export default App;
