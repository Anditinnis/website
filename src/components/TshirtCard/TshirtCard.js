import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './TshirtCard.css';

const TshirtCard = ({ tshirt, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  const handleAddToCart = () => {
    if ((tshirt.colors.length > 0 && !selectedColor) || (tshirt.sizes.length > 0 && !selectedSize)) {
      setShowOptions(true);
      return;
    }
    
    onAddToCart(tshirt, selectedColor, selectedSize);
    setSelectedColor('');
    setSelectedSize('');
    setShowOptions(false);
    alert(`"${tshirt.name}" добавлена в корзину!`);
  };

  const handleQuickAdd = () => {
    if (tshirt.colors.length === 0 && tshirt.sizes.length === 0) {
      onAddToCart(tshirt, '', '');
      alert(`"${tshirt.name}" добавлена в корзину!`);
    } else {
      setShowOptions(true);
    }
  };

  return (
    <div className="tshirt-card">
      <div className="tshirt-image">
        <img src={tshirt.image} alt={tshirt.name} />
        <div className="tshirt-overlay">
          <button 
            className="add-to-cart-btn"
            onClick={handleQuickAdd}
          >
            В корзину
          </button>
        </div>
      </div>
      
      <div className="tshirt-info">
        <h3 className="tshirt-name">{tshirt.name}</h3>
        <p className="tshirt-price">${tshirt.price}</p>
        
        {showOptions && (
          <div className="selection-options">
            {tshirt.colors.length > 0 && (
              <div className="color-selection">
                <label>Выберите цвет:</label>
                <div className="color-options">
                  {tshirt.colors.map((color) => (
                    <button
                      key={color}
                      className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {tshirt.sizes.length > 0 && (
              <div className="size-selection">
                <label>Выберите размер:</label>
                <div className="size-options">
                  {tshirt.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="selection-actions">
              <button 
                className="confirm-btn"
                onClick={handleAddToCart}
                disabled={(tshirt.colors.length > 0 && !selectedColor) || (tshirt.sizes.length > 0 && !selectedSize)}
              >
                Добавить в корзину
              </button>
              <button 
                className="cancel-btn"
                onClick={() => setShowOptions(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        )}

        <div className="tshirt-colors">
          {tshirt.colors.map((color) => (
            <span 
              key={`color-${tshirt.id}-${color}`}
              className="color-dot"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        <div className="tshirt-sizes">
          {tshirt.sizes.map((size) => (
            <span 
              key={`size-${tshirt.id}-${size}`}
              className="size-tag"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

TshirtCard.propTypes = {
  tshirt: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    colors: PropTypes.arrayOf(PropTypes.string).isRequired,
    sizes: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
};

export default TshirtCard;