import React, { useState } from 'react';
import { useTshirts } from '../../context/TshirtContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart, createOrder } = useTshirts();
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleCheckout = (e) => {
    e.preventDefault();
    const order = createOrder({
      customer: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      address: customerInfo.address
    });
    
    alert(`Заказ #${order.id} успешно создан! Сумма: $${order.total}`);
    setShowCheckout(false);
    setCustomerInfo({ name: '', email: '', phone: '', address: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Корзина</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {!showCheckout ? (
          <>
            <div className="cart-content">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>Корзина пуста</p>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.cartId} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <p className="item-price">${item.price}</p>
                        {(item.selectedColor || item.selectedSize) && (
                          <div className="item-options">
                            {item.selectedColor && (
                              <span>Цвет: 
                                <span 
                                  className="color-dot-small"
                                  style={{ backgroundColor: item.selectedColor }}
                                />
                              </span>
                            )}
                            {item.selectedSize && (
                              <span>Размер: {item.selectedSize}</span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="item-controls">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                          >-</button>
                          <span>{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                          >+</button>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item.cartId)}
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Итого: ${getCartTotal().toFixed(2)}</strong>
                </div>
                <div className="cart-actions">
                  <button className="clear-btn" onClick={clearCart}>
                    Очистить корзину
                  </button>
                  <button 
                    className="checkout-btn"
                    onClick={() => setShowCheckout(true)}
                  >
                    Оформить заказ
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="checkout-form">
            <h3>Оформление заказа</h3>
            <form onSubmit={handleCheckout}>
              <div className="form-group">
                <label>Имя и фамилия:</label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Телефон:</label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Адрес доставки:</label>
                <textarea
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  required
                />
              </div>
              <div className="checkout-actions">
                <button type="button" onClick={() => setShowCheckout(false)}>
                  Назад
                </button>
                <button type="submit" className="submit-order-btn">
                  Подтвердить заказ
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;    