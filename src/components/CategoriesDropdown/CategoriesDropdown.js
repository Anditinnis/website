import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './CategoriesDropdown.css';

const CategoriesDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const categories = [
    { 
      name: "Все товары", 
      path: "/products",
      count: 14
    },
    { 
      name: "Футболки", 
      path: "/products?category=tshirts",
      count: 3
    },
    { 
      name: "Майки", 
      path: "/products?category=tank-tops",
      count: 2
    },
    { 
      name: "Штаны", 
      path: "/products?category=pants", 
      count: 2
    },
    { 
      name: "Худи", 
      path: "/products?category=hoodies",
      count: 2
    },
    { 
      name: "Куртки", 
      path: "/products?category=jackets",
      count: 2
    },
    { 
      name: "Аксессуары", 
      path: "/products?category=accessories",
      count: 3
    }
  ];

  const getCurrentCategory = () => {
    if (location.pathname === '/products') {
      const urlParams = new URLSearchParams(location.search);
      const category = urlParams.get('category');
      const currentCat = categories.find(cat => cat.path.includes(category));
      return currentCat ? currentCat.name : 'Категории';
    }
    return 'Категории';
  };

  const handleCategoryClick = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <div 
      className="categories-dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <a className="dropdown-toggle">
        {getCurrentCategory()} ▼
      </a>
      
      {isOpen && (
        <div className="dropdown-menu">
          {categories.map((category, index) => (
            <div
              key={index}
              className="dropdown-item"
              onClick={() => handleCategoryClick(category.path)}
            >
              <span className="category-name">{category.name}</span>
              <span className="category-count">({category.count})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoriesDropdown;