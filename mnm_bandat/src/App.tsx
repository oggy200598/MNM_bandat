import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Public/HomePage.js';
import LoginPage from './pages/Auth/LoginPage.js';
import ProductListPage from './pages/Core/ProductListPage.js';
import NotFoundPage from './pages/System/NotFoundPage.js';

// Import các Layouts hoặc Components dùng chung
import Navbar from './components/Navigation/Navbar.js';
import Footer from './components/Navigation/Footer.js';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navbar sẽ xuất hiện ở tất cả các trang */}
        <Navbar />

        {/* Khu vực nội dung thay đổi theo URL */}
        <main className="main-content" style={{ minHeight: '80vh', padding: '20px' }}>
          <Routes>
            {/* Cấu hình các đường dẫn */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/products" element={<ProductListPage />} />

            {/* Trang 404 khi người dùng nhập sai URL - Luôn để ở cuối cùng */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Footer sẽ xuất hiện ở tất cả các trang */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;