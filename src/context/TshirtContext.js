import React, { createContext, useContext, useState, useEffect } from 'react';

const TshirtContext = createContext();

export const useTshirts = () => {
  const context = useContext(TshirtContext);
  if (!context) {
    throw new Error('useTshirts must be used within a TshirtProvider');
  }
  return context;
};

export const TshirtProvider = ({ children }) => {
  const [tshirts, setTshirts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Загрузка товаров по категориям
  useEffect(() => {
    const productsByCategory = [
      // Футболки
      {
        id: 1,
        name: "Классическая белая футболка",
        price: 19.99,
        image: "../foto/cover.png",
        colors: ["#ffffff", "#000000", "#ff0000"],
        sizes: ["S", "M", "L", "XL"],
        stock: 50,
        category: "tshirts",
        description: "Классическая футболка из 100% хлопка"
      },
      {
        id: 2,
        name: "Черная премиум футболка",
        price: 24.99,
        image: "../foto/cover-1.png",
        colors: ["#000000", "#333333", "#1a1a1a"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 30,
        category: "tshirts",
        description: "Премиум футболка из плотного хлопка"
      },
      {
        id: 3,
        name: "Футболка с принтом",
        price: 22.50,
        image: "../foto/cover-2.png",
        colors: ["#0000ff", "#1e90ff", "#ffffff"],
        sizes: ["S", "M", "L"],
        stock: 25,
        category: "tshirts",
        description: "Футболка с уникальным принтом"
      },

      // Майки
      {
        id: 4,
        name: "Черная майка",
        price: 15.99,
        image: "../foto/tank-top-1.png",
        colors: ["#000000", "#333333", "#666666"],
        sizes: ["S", "M", "L", "XL"],
        stock: 40,
        category: "tank-tops",
        description: "Удобная майка для спорта"
      },
      {
        id: 5,
        name: "Белая майка",
        price: 14.99,
        image: "../foto/tank-top-2.png",
        colors: ["#ffffff", "#f0f0f0"],
        sizes: ["S", "M", "L"],
        stock: 35,
        category: "tank-tops",
        description: "Классическая белая майка"
      },

      // Штаны
      {
        id: 6,
        name: "Спортивные штаны",
        price: 34.99,
        image: "../foto/pants-1.png",
        colors: ["#000000", "#2c3e50", "#34495e"],
        sizes: ["S", "M", "L", "XL"],
        stock: 20,
        category: "pants",
        description: "Удобные спортивные штаны"
      },
      {
        id: 7,
        name: "Джинсы классические",
        price: 49.99,
        image: "../foto/jeans-1.png",
        colors: ["#2c3e50", "#34495e", "#7f8c8d"],
        sizes: ["28", "30", "32", "34", "36"],
        stock: 15,
        category: "pants",
        description: "Классические джинсы"
      },

      // Худи
      {
        id: 8,
        name: "Серое худи",
        price: 39.99,
        image: "../foto/hoodie-1.png",
        colors: ["#808080", "#a9a9a9", "#696969"],
        sizes: ["S", "M", "L", "XL"],
        stock: 25,
        category: "hoodies",
        description: "Теплое и удобное худи"
      },
      {
        id: 9,
        name: "Черное худи с капюшоном",
        price: 44.99,
        image: "../foto/hoodie-2.png",
        colors: ["#000000", "#1a1a1a"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 20,
        category: "hoodies",
        description: "Стильное худи с капюшоном"
      },

      // Куртки
      {
        id: 10,
        name: "Джинсовая куртка",
        price: 69.99,
        image: "../foto/jacket-1.png",
        colors: ["#1e3799", "#4a69bd", "#6a89cc"],
        sizes: ["S", "M", "L", "XL"],
        stock: 10,
        category: "jackets",
        description: "Классическая джинсовая куртка"
      },
      {
        id: 11,
        name: "Куртка-ветровка",
        price: 55.99,
        image: "../foto/jacket-2.png",
        colors: ["#ffffff", "#f8c291", "#e55039"],
        sizes: ["S", "M", "L"],
        stock: 12,
        category: "jackets",
        description: "Легкая ветровка для прохладной погоды"
      },

      // Аксессуары
      {
        id: 12,
        name: "Бейсболка",
        price: 19.99,
        image: "../foto/accessory-1.png",
        colors: ["#000000", "#ffffff", "#e74c3c"],
        sizes: ["Универсальный"],
        stock: 50,
        category: "accessories",
        description: "Стильная бейсболка"
      },
      {
        id: 13,
        name: "Рюкзак городской",
        price: 45.99,
        image: "../foto/accessory-2.png",
        colors: ["#2c3e50", "#34495e", "#7f8c8d"],
        sizes: ["Универсальный"],
        stock: 15,
        category: "accessories",
        description: "Вместительный городской рюкзак"
      },
      {
        id: 14,
        name: "Кепка летняя",
        price: 16.99,
        image: "../foto/accessory-3.png",
        colors: ["#f6b93b", "#e55039", "#4a69bd"],
        sizes: ["Универсальный"],
        stock: 30,
        category: "accessories",
        description: "Легкая летняя кепка"
      }
    ];

    // Загрузка из localStorage
    const savedCart = localStorage.getItem('tshirt-cart');
    const savedOrders = localStorage.getItem('tshirt-orders');
    
    setTshirts(productsByCategory);
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  // ... остальные функции остаются без изменений ...
  const addTshirt = (newTshirt) => {
    const tshirt = {
      ...newTshirt,
      id: Date.now(),
      stock: parseInt(newTshirt.stock) || 0,
      price: parseFloat(newTshirt.price)
    };
    setTshirts(prev => [...prev, tshirt]);
  };

  const updateTshirt = (id, updatedTshirt) => {
    setTshirts(prev => prev.map(tshirt => 
      tshirt.id === id ? { ...tshirt, ...updatedTshirt } : tshirt
    ));
  };

  const deleteTshirt = (id) => {
    setTshirts(prev => prev.filter(tshirt => tshirt.id !== id));
  };

  const addToCart = (tshirt, selectedColor = '', selectedSize = '') => {
    const cartItem = {
      ...tshirt,
      cartId: Date.now(),
      selectedColor,
      selectedSize,
      quantity: 1
    };
    
    setCart(prev => {
      const existingItem = prev.find(item => 
        item.id === tshirt.id && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
      );
      
      if (existingItem) {
        return prev.map(item =>
          item.cartId === existingItem.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prev, cartItem];
    });
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateCartQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(cartId);
      return;
    }
    
    setCart(prev => prev.map(item =>
      item.cartId === cartId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const createOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      items: [...cart],
      total: getCartTotal(),
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const value = {
    tshirts,
    cart,
    orders,
    addTshirt,
    updateTshirt,
    deleteTshirt,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    createOrder,
    updateOrderStatus
  };

  return (
    <TshirtContext.Provider value={value}>
      {children}
    </TshirtContext.Provider>
  );
};      