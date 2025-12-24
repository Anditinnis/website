import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useTshirts } from '../../context/TshirtContext';
import TshirtCard from '../../components/TshirtCard/TshirtCard';
import './ProductsPage.css';

const ProductsPage = () => {
  const { tshirts, addToCart } = useTshirts();
  const location = useLocation();
  
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 100,
    selectedColors: [],
    selectedSizes: [],
    searchQuery: ''
  });

  // Получаем категорию из URL
  const category = useMemo(() => {
    const urlParams = new URLSearchParams(location.search);
    return urlParams.get('category') || 'all';
  }, [location.search]);

  // Находим минимальную и максимальную цены для слайдера
  const priceRange = useMemo(() => {
    if (tshirts.length === 0) return { min: 0, max: 100 };
    
    const prices = tshirts.map(product => product.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices))
    };
  }, [tshirts]);

  // Фильтрация по категории
  const filteredByCategory = useMemo(() => {
    if (category === 'all') return tshirts;
    return tshirts.filter(product => product.category === category);
  }, [tshirts, category]);

  // Получаем доступные цвета и размеры для текущей категории
  const availableColors = useMemo(() => {
    const colors = new Set();
    filteredByCategory.forEach(product => {
      product.colors.forEach(color => colors.add(color));
    });
    return Array.from(colors);
  }, [filteredByCategory]);

  const availableSizes = useMemo(() => {
    const sizes = new Set();
    filteredByCategory.forEach(product => {
      product.sizes.forEach(size => sizes.add(size));
    });
    return Array.from(sizes);
  }, [filteredByCategory]);

  // Полная фильтрация товаров
  const filteredProducts = useMemo(() => {
    return filteredByCategory.filter(product => {
      // Фильтр по цене
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      // Фильтр по цвету
      if (filters.selectedColors.length > 0) {
        const hasMatchingColor = product.colors.some(color => 
          filters.selectedColors.includes(color)
        );
        if (!hasMatchingColor) return false;
      }

      // Фильтр по размеру
      if (filters.selectedSizes.length > 0) {
        const hasMatchingSize = product.sizes.some(size => 
          filters.selectedSizes.includes(size)
        );
        if (!hasMatchingSize) return false;
      }

      // Фильтр по поисковому запросу
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        if (!product.name.toLowerCase().includes(query) && 
            !product.description.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [filteredByCategory, filters]);

  const handleAddToCart = (product, color, size) => {
    addToCart(product, color, size);
  };

  const handlePriceRangeChange = (min, max) => {
    setFilters(prev => ({
      ...prev,
      minPrice: min,
      maxPrice: max
    }));
  };

  const handleMinPriceChange = (value) => {
    const minValue = Math.min(value, filters.maxPrice - 1);
    setFilters(prev => ({
      ...prev,
      minPrice: minValue
    }));
  };

  const handleMaxPriceChange = (value) => {
    const maxValue = Math.max(value, filters.minPrice + 1);
    setFilters(prev => ({
      ...prev,
      maxPrice: maxValue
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
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      selectedColors: [],
      selectedSizes: [],
      searchQuery: ''
    });
  };

  const getCategoryName = () => {
    const categories = {
      'all': 'Все товары',
      'tshirts': 'Футболки',
      'tank-tops': 'Майки',
      'pants': 'Штаны',
      'hoodies': 'Худи',
      'jackets': 'Куртки',
      'accessories': 'Аксессуары'
    };
    return categories[category] || 'Все товары';
  };

  const hasActiveFilters = filters.selectedColors.length > 0 || 
                          filters.selectedSizes.length > 0 || 
                          filters.searchQuery || 
                          filters.minPrice > priceRange.min || 
                          filters.maxPrice < priceRange.max;

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>{getCategoryName()}</h1>
        <p>Найдено товаров: {filteredProducts.length}</p>
      </div>

      <div className="products-layout">
        {/* Боковая панель фильтров */}
        <aside className="filters-sidebar">
          <div className="filter-section">
            <h3>Цена</h3>
            <div className="price-filter">
              <div className="price-slider-container">
                <div className="price-slider">
                  <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    value={filters.minPrice}
                    onChange={(e) => handleMinPriceChange(Number(e.target.value))}
                    className="slider-min"
                  />
                  <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    value={filters.maxPrice}
                    onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
                    className="slider-max"
                  />
                  <div className="slider-track">
                    <div 
                      className="slider-range"
                      style={{
                        left: `${((filters.minPrice - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%`,
                        right: `${100 - ((filters.maxPrice - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
                
                <div className="price-inputs">
                  <div className="price-input-group">
                    <label>От:</label>
                    <input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => handleMinPriceChange(Number(e.target.value))}
                      min={priceRange.min}
                      max={filters.maxPrice - 1}
                    />
                  </div>
                  <div className="price-input-group">
                    <label>До:</label>
                    <input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
                      min={filters.minPrice + 1}
                      max={priceRange.max}
                    />
                  </div>
                </div>
                
                <div className="price-display">
                  ${filters.minPrice} - ${filters.maxPrice}
                </div>
              </div>
            </div>
          </div>

          {availableColors.length > 0 && (
            <div className="filter-section">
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
                    <span className="color-name">{color}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {availableSizes.length > 0 && (
            <div className="filter-section">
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
          )}

          {hasActiveFilters && (
            <button onClick={resetFilters} className="reset-filters-btn">
              Сбросить фильтры
            </button>
          )}
        </aside>

        {/* Основной контент */}
        <main className="products-content">
          <div className="products-grid">
            {filteredProducts.map(product => (
              <TshirtCard 
                key={product.id}
                tshirt={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-results">
              <p>По вашему запросу ничего не найдено</p>
              <button onClick={resetFilters} className="reset-filters-btn">
                Показать все товары
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;