import React, { useState, useRef } from 'react';
import { useTshirts } from '../../context/TshirtContext';
import './BestSelling.css';

const BestSelling = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedColors, setSelectedColors] = useState({});
  const [showSizeModal, setShowSizeModal] = useState(null);
  const sliderRef = useRef(null);

  const { addToCart } = useTshirts();

  const products = [
    {
      id: 1,
      name: "Classic White Tee",
      price: 29.99,
      originalPrice: 39.99,
      image: "../foto/cover.png",
      rating: 4.8,
      reviews: 124,
      isNew: true,
      discount: 25,
      colors: ["#ffffff", "#f0f0f0", "#e8e8e8"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 2,
      name: "Black Premium Cotton",
      price: 34.99,
      originalPrice: 44.99,
      image: "../foto/cover-1.png",
      rating: 4.9,
      reviews: 89,
      isNew: false,
      discount: 22,
      colors: ["#000000", "#333333", "#1a1a1a"],
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: 3,
      name: "Navy Blue Slim Fit",
      price: 31.99,
      originalPrice: 41.99,
      image: "../foto/cover-2.png",
      rating: 4.7,
      reviews: 156,
      isNew: true,
      discount: 24,
      colors: ["#000080", "#0000ff", "#1e90ff"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 4,
      name: "Gray Heather Comfort",
      price: 27.99,
      originalPrice: 37.99,
      image: "../foto/cover-3.png",
      rating: 4.6,
      reviews: 203,
      isNew: false,
      discount: 26,
      colors: ["#808080", "#a9a9a9", "#696969"],
      sizes: ["L", "XL", "XXL"]
    },
    {
      id: 5,
      name: "Olive Green Essential",
      price: 32.99,
      originalPrice: 42.99,
      image: "../foto/cover-4.png",
      rating: 4.8,
      reviews: 97,
      isNew: true,
      discount: 23,
      colors: ["#556b2f", "#6b8e23", "#808000"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 6,
      name: "Burgundy Classic Fit",
      price: 29.99,
      originalPrice: 39.99,
      image: "../foto/cover-5.png",
      rating: 4.5,
      reviews: 167,
      isNew: false,
      discount: 25,
      colors: ["#800020", "#722f37", "#9b2d2d"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 7,
      name: "Red Sport Performance",
      price: 35.99,
      originalPrice: 45.99,
      image: "../foto/cover-6.png",
      rating: 4.7,
      reviews: 78,
      isNew: true,
      discount: 22,
      colors: ["#ff0000", "#dc143c", "#b22222"],
      sizes: ["M", "L", "XL", "XXL"]
    },
    {
      id: 8,
      name: "Purple Vintage Style",
      price: 28.99,
      originalPrice: 38.99,
      image: "../foto/cover-7.png",
      rating: 4.6,
      reviews: 145,
      isNew: false,
      discount: 26,
      colors: ["#800080", "#9370db", "#4b0082"],
      sizes: ["S", "M", "L"]
    }
  ];

  const productsPerView = 4;

  const nextSlide = () => {
    if (currentIndex < products.length - productsPerView) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleAddToCart = (product) => {
    // Если у товара есть размеры, показываем модальное окно выбора
    if (product.sizes && product.sizes.length > 0) {
      setShowSizeModal(product.id);
    } else {
      // Если размеров нет, добавляем сразу в корзину
      addToCart(product, selectedColors[product.id] || '', selectedSizes[product.id] || '');
      alert(`${product.name} добавлен в корзину!`);
    }
  };

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleColorSelect = (productId, color) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: color
    }));
  };

  const confirmAddToCart = (product) => {
    const selectedSize = selectedSizes[product.id];
    const selectedColor = selectedColors[product.id];

    if (product.sizes.length > 0 && !selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }

    addToCart(product, selectedColor || '', selectedSize || '');
    setShowSizeModal(null);
    alert(`${product.name} добавлен в корзину!`);
  };

  const canGoNext = currentIndex < products.length - productsPerView;
  const canGoPrev = currentIndex > 0;

  return (
    <section className="best-selling">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Хиты продаж</h2>
          <p className="section-subtitle">Откройте для себя наши самые популярные футболки</p>
        </div>

        <div className="slider-container">
          {/* Кнопка назад */}
          <button 
            className={`slider-arrow slider-arrow-prev ${!canGoPrev ? 'slider-arrow-disabled' : ''}`}
            onClick={prevSlide}
            disabled={!canGoPrev}
            aria-label="Предыдущие товары"
          >
            ‹
          </button>

          {/* Область слайдера */}
          <div className="slider-wrapper">
            <div 
              ref={sliderRef}
              className="products-slider"
              style={{
                transform: `translateX(-${currentIndex * (100 / productsPerView)}%)`
              }}
            >
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x300/f8fafc/64748b?text=T-Shirt+Image';
                      }}
                    />
                    {product.isNew && <span className="badge new">Новинка</span>}
                    {product.discount && (
                      <span className="badge discount">-{product.discount}%</span>
                    )}
                    <button 
                      className="wishlist-btn"
                      aria-label="Добавить в избранное"
                    >
                      ♡
                    </button>
                  </div>

                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    
                    <div className="product-rating">
                      <div className="stars">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                      </div>
                      <span className="rating-text">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Выбор цвета */}
                    {product.colors && product.colors.length > 0 && (
                      <div className="color-options">
                        {product.colors.map((color, index) => (
                          <button
                            key={index}
                            className={`color-option ${selectedColors[product.id] === color ? 'selected' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => handleColorSelect(product.id, color)}
                            aria-label={`Выбрать цвет ${color}`}
                          />
                        ))}
                      </div>
                    )}

                    <div className="product-price">
                      <span className="current-price">${product.price}</span>
                      {product.originalPrice && (
                        <span className="original-price">${product.originalPrice}</span>
                      )}
                    </div>

                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      В корзину
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Кнопка вперед */}
          <button 
            className={`slider-arrow slider-arrow-next ${!canGoNext ? 'slider-arrow-disabled' : ''}`}
            onClick={nextSlide}
            disabled={!canGoNext}
            aria-label="Следующие товары"
          >
            ›
          </button>
        </div>

        {/* Индикаторы слайдов */}
        <div className="slider-indicators">
          {Array.from({ length: Math.ceil(products.length / productsPerView) }).map((_, index) => (
            <button
              key={index}
              className={`slider-indicator ${index === Math.floor(currentIndex / productsPerView) ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index * productsPerView)}
              aria-label={`Перейти к слайду ${index + 1}`}
              aria-current={index === Math.floor(currentIndex / productsPerView)}
            />
          ))}
        </div>

        {/* Модальное окно выбора размера */}
        {showSizeModal && (
          <div className="modal-overlay">
            <div className="size-modal">
              <div className="modal-header">
                <h3>Выберите размер</h3>
                <button 
                  className="close-modal"
                  onClick={() => setShowSizeModal(null)}
                  aria-label="Закрыть окно выбора размера"
                >
                  ×
                </button>
              </div>
              
              <div className="size-options">
                {products.find(p => p.id === showSizeModal)?.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-option ${selectedSizes[showSizeModal] === size ? 'selected' : ''}`}
                    onClick={() => handleSizeSelect(showSizeModal, size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="modal-actions">
                <button 
                  className="confirm-btn"
                  onClick={() => confirmAddToCart(products.find(p => p.id === showSizeModal))}
                >
                  Добавить в корзину
                </button>
                <button 
                  className="cancel-btn"
                  onClick={() => setShowSizeModal(null)}
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BestSelling;