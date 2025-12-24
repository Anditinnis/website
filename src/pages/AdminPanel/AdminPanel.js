import React, { useState, useEffect } from 'react';
import { useTshirts } from '../../context/TshirtContext';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    colors: [],
    sizes: [],
    stock: ''
  });
  const [editingProduct, setEditingProduct] = useState(null);

  const { 
    tshirts, 
    cart, 
    addTshirt, 
    updateTshirt, 
    deleteTshirt, 
    orders: contextOrders = [], 
    updateOrderStatus 
  } = useTshirts();

  // Загрузка заказов
  useEffect(() => {
    const mockOrders = [
      {
        id: 1001,
        customer: "Иван Петров",
        email: "ivan@mail.com",
        phone: "+7 999 123-45-67",
        address: "ул. Примерная, д. 123, кв. 45",
        products: ["Классическая белая футболка"],
        total: 19.99,
        status: "completed",
        date: "2024-01-15"
      },
      {
        id: 1002,
        customer: "Мария Сидорова",
        email: "maria@mail.com",
        phone: "+7 999 765-43-21",
        address: "пр. Тестовый, д. 456, кв. 78",
        products: ["Черная премиум футболка", "Синяя спортивная футболка"],
        total: 47.48,
        status: "pending",
        date: "2024-01-16"
      }
    ];
    setOrders(mockOrders);
  }, []);

  const handleAddProduct = (e) => {
    e.preventDefault();
    addTshirt(newProduct);
    setNewProduct({
      name: '',
      price: '',
      image: '',
      colors: [],
      sizes: [],
      stock: ''
    });
    alert('Товар добавлен!');
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    updateTshirt(editingProduct.id, editingProduct);
    setEditingProduct(null);
    alert('Товар обновлен!');
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      deleteTshirt(productId);
    }
  };

  const startEditing = (product) => {
    setEditingProduct({ ...product });
    setActiveTab('edit');
  };

  const cancelEditing = () => {
    setEditingProduct(null);
    setActiveTab('products');
  };

  const handleOrderStatusUpdate = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  // Безопасное получение статистики
  const stats = {
    totalProducts: tshirts?.length || 0,
    totalOrders: orders?.length || 0,
    pendingOrders: orders?.filter(order => order.status === 'pending')?.length || 0,
    completedOrders: orders?.filter(order => order.status === 'completed')?.length || 0,
    totalCartItems: cart?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0,
    activeCarts: cart?.length > 0 ? 'Есть активные' : 'Нет активных'
  };

  // Объединяем заказы безопасно
  const allOrders = [...(contextOrders || []), ...(orders || [])];

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Панель администратора</h1>
        <div className="admin-stats">
          <div className="stat-card">
            <h3>Товары</h3>
            <span className="stat-number">{stats.totalProducts}</span>
          </div>
          <div className="stat-card">
            <h3>Всего заказов</h3>
            <span className="stat-number">{allOrders.length}</span>
          </div>
          <div className="stat-card">
            <h3>Ожидают</h3>
            <span className="stat-number">{stats.pendingOrders}</span>
          </div>
          <div className="stat-card">
            <h3>В корзинах</h3>
            <span className="stat-number">{stats.totalCartItems}</span>
          </div>
          <div className="stat-card">
            <h3>Активные корзины</h3>
            <span className="stat-number">{stats.activeCarts}</span>
          </div>
        </div>
      </header>

      <nav className="admin-nav">
        <button 
          className={activeTab === 'products' ? 'active' : ''}
          onClick={() => setActiveTab('products')}
        >
          Управление товарами
        </button>
        <button 
          className={activeTab === 'orders' ? 'active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          Управление заказами
        </button>
        <button 
          className={activeTab === 'add' ? 'active' : ''}
          onClick={() => setActiveTab('add')}
        >
          Добавить товар
        </button>
        {editingProduct && (
          <button 
            className={activeTab === 'edit' ? 'active' : ''}
            onClick={() => setActiveTab('edit')}
          >
            Редактирование
          </button>
        )}
      </nav>

      <main className="admin-content">
        {activeTab === 'products' && (
          <div className="products-management">
            <h2>Управление товарами</h2>
            <div className="products-list">
              {(tshirts || []).map(product => (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>Цена: ${product.price}</p>
                    <p>На складе: {product.stock} шт.</p>
                    <div className="product-colors">
                      {(product.colors || []).map((color, index) => (
                        <span 
                          key={index}
                          className="color-dot-small"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                    <div className="product-sizes">
                      Размеры: {(product.sizes || []).join(', ')}
                    </div>
                    <div className="product-actions">
                      <button 
                        className="edit-btn"
                        onClick={() => startEditing(product)}
                      >
                        Редактировать
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-management">
            <h2>Управление заказами</h2>
            <div className="orders-list">
              {(allOrders || []).map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>Заказ #{order.id}</h3>
                    <span className={`status-badge ${order.status || 'pending'}`}>
                      {order.status === 'pending' ? 'Ожидает' : 
                       order.status === 'completed' ? 'Завершен' : 'Отменен'}
                    </span>
                  </div>
                  <div className="order-details">
                    <p><strong>Клиент:</strong> {order.customer || 'Не указан'}</p>
                    <p><strong>Email:</strong> {order.email || 'Не указан'}</p>
                    <p><strong>Телефон:</strong> {order.phone || 'Не указан'}</p>
                    <p><strong>Адрес:</strong> {order.address || 'Не указан'}</p>
                    <p><strong>Товары:</strong></p>
                    <div className="order-items">
                      {(order.items || []).map((item, index) => (
                        <div key={index} className="order-item">
                          {item.name} - ${item.price} x {item.quantity}
                          {(item.selectedColor || item.selectedSize) && (
                            <span className="item-options">
                              {item.selectedColor && ` Цвет: ${item.selectedColor}`}
                              {item.selectedSize && ` Размер: ${item.selectedSize}`}
                            </span>
                          )}
                        </div>
                      ))}
                      {(order.products || []).map((product, index) => (
                        <div key={index} className="order-item">
                          {product}
                        </div>
                      ))}
                    </div>
                    <p><strong>Сумма:</strong> ${order.total || '0.00'}</p>
                    <p><strong>Дата:</strong> {order.date || 'Не указана'}</p>
                  </div>
                  <div className="order-actions">
                    <select 
                      value={order.status || 'pending'}
                      onChange={(e) => handleOrderStatusUpdate(order.id, e.target.value)}
                    >
                      <option value="pending">Ожидает</option>
                      <option value="completed">Завершен</option>
                      <option value="cancelled">Отменен</option>
                    </select>
                    <button className="view-btn">Подробнее</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="add-product">
            <h2>Добавить новый товар</h2>
            <form onSubmit={handleAddProduct} className="product-form">
              <div className="form-group">
                <label>Название товара:</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Цена:</label>
                <input
                  type="number"
                  step="0.01"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>URL изображения:</label>
                <input
                  type="url"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Количество на складе:</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Цвета (через запятую):</label>
                <input
                  type="text"
                  placeholder="#ffffff, #000000, #ff0000"
                  onChange={(e) => setNewProduct({
                    ...newProduct, 
                    colors: e.target.value.split(',').map(c => c.trim())
                  })}
                />
              </div>
              
              <div className="form-group">
                <label>Размеры (через запятую):</label>
                <input
                  type="text"
                  placeholder="S, M, L, XL"
                  onChange={(e) => setNewProduct({
                    ...newProduct, 
                    sizes: e.target.value.split(',').map(s => s.trim())
                  })}
                />
              </div>
              
              <button type="submit" className="submit-btn">Добавить товар</button>
            </form>
          </div>
        )}

        {activeTab === 'edit' && editingProduct && (
          <div className="edit-product">
            <h2>Редактировать товар</h2>
            <form onSubmit={handleUpdateProduct} className="product-form">
              <div className="form-group">
                <label>Название товара:</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Цена:</label>
                <input
                  type="number"
                  step="0.01"
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>URL изображения:</label>
                <input
                  type="url"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Количество на складе:</label>
                <input
                  type="number"
                  value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Цвета (через запятую):</label>
                <input
                  type="text"
                  value={(editingProduct.colors || []).join(', ')}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct, 
                    colors: e.target.value.split(',').map(c => c.trim())
                  })}
                />
              </div>
              
              <div className="form-group">
                <label>Размеры (через запятую):</label>
                <input
                  type="text"
                  value={(editingProduct.sizes || []).join(', ')}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct, 
                    sizes: e.target.value.split(',').map(s => s.trim())
                  })}
                />
              </div>
              
              <div className="form-actions">
                <button type="submit" className="submit-btn">Сохранить изменения</button>
                <button type="button" onClick={cancelEditing} className="cancel-btn">Отмена</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;