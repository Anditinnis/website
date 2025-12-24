import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTshirts } from "../../context/TshirtContext";
import { useAuth } from "../../context/AuthContext";
import "./Navigation.css";
import SearchBar from "../SearchBar/SearchBar";
import CategoriesDropdown from '../CategoriesDropdown/CategoriesDropdown';
import Cart from '../Cart/Cart';

const Navigation = () => {
  const { getCartItemsCount } = useTshirts();
  const { user, logout, isAdmin } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Закрываем меню при изменении размера окна
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSearch = (searchTerm) => {
    console.log("Поиск:", searchTerm);
    // Ваша логика поиска
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleMobileLinkClick = () => {
    closeAllMenus();
  };

  // Компонент кнопок аутентификации для повторного использования
  const AuthButtons = ({ onButtonClick, mobile = false }) => (
    <div className={`auth-buttons ${mobile ? 'auth-buttons-mobile' : ''}`}>
      <Link 
        to="/login" 
        className={`auth-link login ${mobile ? 'mobile' : ''}`} 
        onClick={onButtonClick}
      >
        Войти
      </Link>
      <Link 
        to="/register" 
        className={`auth-link register ${mobile ? 'mobile' : ''}`} 
        onClick={onButtonClick}
      >
        Регистрация
      </Link>
    </div>
  );

  return (
    <>
      {/* Баннер с акцией */}
      <div className="order-now">
        <p>Получите скидку 25% на первый заказ</p>
        <a href="#">Заказать сейчас</a>
      </div>

      {/* Основная навигация */}
      <nav className="navigation">
        {/* Бренд и кнопка мобильного меню */}
        <div className="nav-brand-mobile-wrapper">
          <div className="nav-brand">
            <Link to="/" onClick={closeAllMenus}>
              <img src="../foto/Logo/Vector.svg" alt="Логотип" />
              FashionStore
            </Link>
          </div>
          
          {/* Кнопка гамбургер меню для мобильных */}
          <button 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Открыть меню"
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Основные ссылки навигации для десктопа */}
        <div className="nav-main">
          <ul className="nav-links">
            <li>
              <Link to="/" onClick={closeAllMenus}>Главная</Link>
            </li>
            <li>
              <CategoriesDropdown onClose={closeAllMenus} />
            </li>
            <li>
              <Link to="/about" onClick={closeAllMenus}>О нас</Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeAllMenus}>Контакты</Link>
            </li>
            {isAdmin() && (
              <li>
                <Link to="/admin" onClick={closeAllMenus}>Админка</Link> 
              </li>
            )}
          </ul>

          {/* Поиск для десктопа */}
          <div className="nav-search-desktop">
            <SearchBar onSearch={handleSearch} placeholder="Поиск по сайту..." />
          </div>
        </div>

        {/* Правая часть навигации */}
        <div className="nav-actions">
          {/* Поиск для мобильных */}
          <div className="nav-search-mobile">
            <SearchBar onSearch={handleSearch} placeholder="Поиск..." />
          </div>
          
          {/* Иконка корзины с счетчиком */}
          <div 
            className="cart-icon-wrapper" 
            onClick={() => {
              setIsCartOpen(true);
              closeAllMenus();
            }}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && setIsCartOpen(true)}
          >
            <img src="../foto/Icon.svg" alt="Корзина" className="nav-icon" />
            {getCartItemsCount() > 0 && (
              <span className="cart-badge">{getCartItemsCount()}</span>
            )}
          </div>
          
          {/* Меню пользователя */}
          <div className="user-menu-wrapper">
            {user ? (
              <div className="user-menu">
                <button 
                  className="user-button"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  aria-label="Меню пользователя"
                  aria-expanded={isUserMenuOpen}
                >
                  <img src="../foto/Vector-1.svg" alt="Профиль" className="nav-icon" />
                  <span className="user-greeting">Привет, {user.firstName}</span>
                </button>
                
                {isUserMenuOpen && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <strong>{user.firstName} {user.lastName}</strong>
                      <span>{user.email}</span>
                      {isAdmin() && <span className="admin-badge">Администратор</span>}
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link 
                      to="/profile" 
                      className="dropdown-item"
                      onClick={closeAllMenus}
                    >
                      📋 Мой профиль
                    </Link>
                    <Link 
                      to="/orders" 
                      className="dropdown-item"
                      onClick={closeAllMenus}
                    >
                      📦 Мои заказы
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button 
                      className="dropdown-item logout"
                      onClick={handleLogout}
                    >
                      🚪 Выйти
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <AuthButtons onButtonClick={closeAllMenus} />
            )}
          </div>
        </div>

        {/* Мобильное меню */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-content">
            {/* Поиск в мобильном меню */}
            <div className="mobile-search">
              <SearchBar onSearch={handleSearch} placeholder="Поиск..." />
            </div>

            {/* Навигационные ссылки */}
            <ul className="mobile-nav-links">
              <li>
                <Link to="/" onClick={handleMobileLinkClick}>Главная</Link>
              </li>
              <li>
                <CategoriesDropdown onClose={handleMobileLinkClick} mobile={true} />
              </li>
              <li>
                <Link to="/about" onClick={handleMobileLinkClick}>О нас</Link>
              </li>
              <li>
                <Link to="/contact" onClick={handleMobileLinkClick}>Контакты</Link>
              </li>
              {isAdmin() && (
                <li>
                  <Link to="/admin" onClick={handleMobileLinkClick}>Админка</Link> 
                </li>
              )}
            </ul>

            {/* Кнопки аутентификации для мобильных */}
            {!user ? (
              <div className="mobile-auth-section">
                <AuthButtons onButtonClick={handleMobileLinkClick} mobile={true} />
              </div>
            ) : (
              <div className="mobile-user-section">
                <div className="mobile-user-info">
                  <strong>{user.firstName} {user.lastName}</strong>
                  <span>{user.email}</span>
                  {isAdmin() && <span className="admin-badge">Администратор</span>}
                </div>
                <div className="mobile-user-links">
                  <Link 
                    to="/profile" 
                    className="mobile-user-link"
                    onClick={handleMobileLinkClick}
                  >
                    📋 Мой профиль
                  </Link>
                  <Link 
                    to="/orders" 
                    className="mobile-user-link"
                    onClick={handleMobileLinkClick}
                  >
                    📦 Мои заказы
                  </Link>
                  <button 
                    className="mobile-user-link logout"
                    onClick={handleLogout}
                  >
                    🚪 Выйти
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Компонент корзины */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Оверлей для закрытия меню при клике вне его */}
      {(isUserMenuOpen || isMobileMenuOpen) && (
        <div 
          className="dropdown-overlay"
          onClick={closeAllMenus}
        />
      )}
    </>
  );
};

export default Navigation;