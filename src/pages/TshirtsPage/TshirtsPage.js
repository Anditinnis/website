import React, { useState, useMemo } from 'react';
import { useTshirts } from '../../context/TshirtContext';
import TshirtCard from '../../components/TshirtCard/TshirtCard';
import Cart from '../../components/Cart/Cart';
import './TshirtsPage.css';

const TshirtsPage = () => {
  const { tshirts, cart, addToCart, getCartItemsCount } = useTshirts();
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 50,
    selectedColors: [],
    selectedSizes: [],
    searchQuery: ''
  });

  // Получаем все доступные цвета и размеры для фильтров
  const availableColors = useMemo(() => {
    const colors = new Set();
    tshirts.forEach(tshirt => {
      tshirt.colors.forEach(color => colors.add(color));
    });
    return Array.from(colors);
  }, [tshirts]);

  const availableSizes = useMemo(() => {
    const sizes = new Set();
    tshirts.forEach(tshirt => {
      tshirt.sizes.forEach(size => sizes.add(size));
    });
    return Array.from(sizes);
  }, [tshirts]);

  // Фильтрация товаров
  const filteredTshirts = useMemo(() => {
    return tshirts.filter(tshirt => {
      // Фильтр по цене
      if (tshirt.price < filters.minPrice || tshirt.price > filters.maxPrice) {
        return false;
      }

      // Фильтр по цвету
      if (filters.selectedColors.length > 0) {
        const hasMatchingColor = tshirt.colors.some(color => 
          filters.selectedColors.includes(color)
        );
        if (!hasMatchingColor) return false;
      }

      // Фильтр по размеру
      if (filters.selectedSizes.length > 0) {
        const hasMatchingSize = tshirt.sizes.some(size => 
          filters.selectedSizes.includes(size)
        );
        if (!hasMatchingSize) return false;
      }

      // Фильтр по поисковому запросу
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        if (!tshirt.name.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [tshirts, filters]);

  const handleAddToCart = (tshirt, color, size) => {
    addToCart(tshirt, color, size);
  };


  const handlePriceFilterChange = (min, max) => {
    setFilters(prev => ({
      ...prev,
      minPrice: min,
      maxPrice: max
    }));
  };

  const handleColorFilterChange = (color) => {
    setFilters(prev => ({
      ...prev,
      selectedColors: prev.selectedColors.includes(color)
        ? prev.selectedColors.filter(c => c !== color)
        : [...prev.selectedColors, color]
    }));
  };

  const handleSizeFilterChange = (size) => {
    setFilters(prev => ({
      ...prev,
      selectedSizes: prev.selectedSizes.includes(size)
        ? prev.selectedSizes.filter(s => s !== size)
        : [...prev.selectedSizes, size]
    }));
  };

  const handleSearchChange = (query) => {
    setFilters(prev => ({
      ...prev,
      searchQuery: query
    }));
  };

  const resetFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 50,
      selectedColors: [],
      selectedSizes: [],
      searchQuery: ''
    });
  };

  const removeColorFilter = (color) => {
    setFilters(prev => ({
      ...prev,
      selectedColors: prev.selectedColors.filter(c => c !== color)
    }));
  };

  const removeSizeFilter = (size) => {
    setFilters(prev => ({
      ...prev,
      selectedSizes: prev.selectedSizes.filter(s => s !== size)
    }));
  };
  

  const hasActiveFilters = filters.selectedColors.length > 0 || 
                          filters.selectedSizes.length > 0 || 
                          filters.searchQuery || 
                          filters.minPrice > 0 || 
                          filters.maxPrice < 50;
                          

  return (
      <div className="tshirts-page">
      <div className="page-header">
        <h1>Коллекция футболок</h1>
        <p>Найдите свой идеальный стиль</p>
        <div className="cart-info" onClick={() => setIsCartOpen(true)} style={{cursor: 'pointer'}}>
          🛒 В корзине: {getCartItemsCount()} товаров
        </div>
      </div>

      {/* Панель фильтров */}
      <div className="filters-panel">
        <div className="filter-group">
          <h3>Цена</h3>
          <div className="price-filter">
            <input
              type="range"
              min="0"
              max="50"
              value={filters.minPrice}
              onChange={(e) => handlePriceFilterChange(Number(e.target.value), filters.maxPrice)}
              className="price-slider"
            />
            <input
              type="range"
              min="0"
              max="50"
              value={filters.maxPrice}
              onChange={(e) => handlePriceFilterChange(filters.minPrice, Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-values">
              ${filters.minPrice} - ${filters.maxPrice}
            </div>
          </div>
        </div>

        <div className="filter-group">
          <h3>Цвета</h3>
          <div className="color-filters">
            {availableColors.map(color => (
              <label key={color} className="color-filter-item">
                <input
                  type="checkbox"
                  checked={filters.selectedColors.includes(color)}
                  onChange={() => handleColorFilterChange(color)}
                />
                <span 
                  className="color-dot"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3>Размеры</h3>
          <div className="size-filters">
            {availableSizes.map(size => (
              <label key={size} className="size-filter-item">
                <input
                  type="checkbox"
                  checked={filters.selectedSizes.includes(size)}
                  onChange={() => handleSizeFilterChange(size)}
                />
                <span className="size-tag">{size}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3>Поиск</h3>
          <input
            type="text"
            placeholder="Поиск по названию..."
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input"
          />
        </div>

        {hasActiveFilters && (
          <button onClick={resetFilters} className="reset-filters-btn">
            Сбросить все фильтры
          </button>
        )}
      </div>

      {/* Активные фильтры */}
      {(filters.selectedColors.length > 0 || filters.selectedSizes.length > 0) && (
        <div className="active-filters">
          <h4>Активные фильтры:</h4>
          <div className="active-filters-list">
            {filters.selectedColors.map(color => (
              <span key={color} className="active-filter-tag">
                Цвет: <span 
                  className="color-dot-small"
                  style={{ backgroundColor: color }}
                />
                <button onClick={() => removeColorFilter(color)}>×</button>
              </span>
            ))}
            {filters.selectedSizes.map(size => (
              <span key={size} className="active-filter-tag">
                Размер: {size}
                <button onClick={() => removeSizeFilter(size)}>×</button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Результаты */}
      <div className="results-info">
        Найдено товаров: {filteredTshirts.length}
      </div>

      <div className="tshirts-grid">
        {filteredTshirts.map(tshirt => (
          <TshirtCard 
            key={tshirt.id}
            tshirt={tshirt}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {filteredTshirts.length === 0 && (
        <div className="no-results">
          <p>По вашему запросу ничего не найдено</p>
          <button onClick={resetFilters} className="reset-filters-btn">
            Показать все товары
          </button>
        </div>
      )}
       <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default TshirtsPage;