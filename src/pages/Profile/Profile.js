import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTshirts } from '../../context/TshirtContext';
import './Profile.css';

const Profile = () => {
  const { user, getUserOrders, isAdmin, getAdminStats, updateProfile, getAllUsers, deleteUser } = useAuth();
  const { tshirts } = useTshirts();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    setOrders(getUserOrders());
    if (isAdmin()) {
      setStats(getAdminStats());
      setAllUsers(getAllUsers());
    }
    // Инициализируем форму редактирования
    setEditForm({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });
  }, [user, getUserOrders, getAdminStats, isAdmin, getAllUsers]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = async () => {
    const result = await updateProfile(user.id, editForm);
    if (result.success) {
      setMessage('Профиль успешно обновлен!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(`Ошибка: ${result.error}`);
    }
  };

  const handleCancelEdit = () => {
    setEditForm({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });
    setIsEditing(false);
    setMessage('');
  };

  const handleAdminEdit = async (userId, userData) => {
    const result = await updateProfile(userId, userData);
    if (result.success) {
      setAllUsers(getAllUsers());
      setMessage('Пользователь успешно обновлен!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(`Ошибка: ${result.error}`);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Вы уверены, что хотите удалить пользователя ${userName}?`)) {
      const result = await deleteUser(userId);
      if (result.success) {
        setAllUsers(getAllUsers());
        setMessage('Пользователь удален!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(`Ошибка: ${result.error}`);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: 'pending', text: 'Ожидает' },
      completed: { class: 'completed', text: 'Завершен' },
      cancelled: { class: 'cancelled', text: 'Отменен' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Личный кабинет</h1>
          <div className="user-welcome">
            <h2>Добро пожаловать, {user.firstName}!</h2>
            {isAdmin() && <span className="admin-tag">Администратор</span>}
          </div>
        </div>

        {message && (
          <div className={`message ${message.includes('Ошибка') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="profile-layout">
          {/* Боковое меню */}
          <aside className="profile-sidebar">
            <nav className="sidebar-nav">
              <button 
                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                👤 Личные данные
              </button>
              <button 
                className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                📦 Мои заказы
                {orders.length > 0 && <span className="nav-badge">{orders.length}</span>}
              </button>
              {isAdmin() && (
                <>
                  <button 
                    className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
                    onClick={() => setActiveTab('analytics')}
                  >
                    📊 Аналитика
                  </button>
                  <button 
                    className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
                    onClick={() => setActiveTab('users')}
                  >
                    👥 Управление пользователями
                  </button>
                </>
              )}
            </nav>
          </aside>

          {/* Основной контент */}
          <main className="profile-content">
            {/* Вкладка профиля */}
            {activeTab === 'profile' && (
              <div className="profile-section">
                <div className="section-header">
                  <h3>Личная информация</h3>
                  {!isEditing ? (
                    <button 
                      className="edit-btn"
                      onClick={() => setIsEditing(true)}
                    >
                      ✏️ Редактировать
                    </button>
                  ) : (
                    <div className="edit-actions">
                      <button className="save-btn" onClick={handleSaveProfile}>
                        💾 Сохранить
                      </button>
                      <button className="cancel-btn" onClick={handleCancelEdit}>
                        ❌ Отмена
                      </button>
                    </div>
                  )}
                </div>

                <div className="profile-info-grid">
                  <div className="info-card">
                    <h4>Основные данные</h4>
                    {!isEditing ? (
                      <>
                        <div className="info-item">
                          <label>Имя и фамилия:</label>
                          <span>{user.firstName} {user.lastName}</span>
                        </div>
                        <div className="info-item">
                          <label>Email:</label>
                          <span>{user.email}</span>
                        </div>
                        <div className="info-item">
                          <label>Телефон:</label>
                          <span>{user.phone || 'Не указан'}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="form-group">
                          <label>Имя:</label>
                          <input
                            type="text"
                            name="firstName"
                            value={editForm.firstName}
                            onChange={handleEditChange}
                            className="form-input"
                          />
                        </div>
                        <div className="form-group">
                          <label>Фамилия:</label>
                          <input
                            type="text"
                            name="lastName"
                            value={editForm.lastName}
                            onChange={handleEditChange}
                            className="form-input"
                          />
                        </div>
                        <div className="form-group">
                          <label>Email:</label>
                          <input
                            type="email"
                            name="email"
                            value={editForm.email}
                            onChange={handleEditChange}
                            className="form-input"
                          />
                        </div>
                        <div className="form-group">
                          <label>Телефон:</label>
                          <input
                            type="tel"
                            name="phone"
                            value={editForm.phone}
                            onChange={handleEditChange}
                            className="form-input"
                            placeholder="+7 (999) 999-99-99"
                          />
                        </div>
                      </>
                    )}
                    <div className="info-item">
                      <label>Роль:</label>
                      <span className={`role-badge ${user.role}`}>
                        {user.role === 'admin' ? 'Администратор' : 'Пользователь'}
                      </span>
                    </div>
                  </div>

                  <div className="info-card">
                    <h4>Статистика аккаунта</h4>
                    <div className="info-item">
                      <label>Дата регистрации:</label>
                      <span>{formatDate(user.createdAt)}</span>
                    </div>
                    <div className="info-item">
                      <label>Всего заказов:</label>
                      <span>{orders.length}</span>
                    </div>
                    <div className="info-item">
                      <label>Активные заказы:</label>
                      <span>{orders.filter(o => o.status === 'pending').length}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Вкладка заказов */}
            {activeTab === 'orders' && (
              <div className="orders-section">
                <h3>История заказов</h3>
                {orders.length === 0 ? (
                  <div className="empty-state">
                    <p>У вас пока нет заказов</p>
                    <button className="cta-button">Сделать первый заказ</button>
                  </div>
                ) : (
                  <div className="orders-list">
                    {orders.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div className="order-info">
                            <h4>Заказ #{order.id}</h4>
                            <span className="order-date">{formatDate(order.createdAt)}</span>
                          </div>
                          <div className="order-status">
                            {getStatusBadge(order.status)}
                            <span className="order-total">${order.total}</span>
                          </div>
                        </div>
                        
                        <div className="order-items">
                          <h5>Товары:</h5>
                          {order.items.map((item, index) => (
                            <div key={index} className="order-item">
                              <span className="item-name">{item.name}</span>
                              <span className="item-quantity">×{item.quantity}</span>
                              <span className="item-price">${item.price}</span>
                            </div>
                          ))}
                        </div>

                        <div className="order-footer">
                          <div className="customer-info">
                            <strong>Доставка:</strong> {order.address}
                          </div>
                          <button className="order-action">Подробнее</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Вкладка аналитики (только для админа) */}
            {activeTab === 'analytics' && isAdmin() && (
              <div className="analytics-section">
                <h3>Панель аналитики</h3>
                {stats && (
                  <>
                    <div className="stats-grid">
                      <div className="stat-card revenue">
                        <div className="stat-icon">💰</div>
                        <div className="stat-info">
                          <h4>Общая выручка</h4>
                          <div className="stat-value">${stats.totalRevenue.toFixed(2)}</div>
                        </div>
                      </div>
                      
                      <div className="stat-card orders">
                        <div className="stat-icon">📦</div>
                        <div className="stat-info">
                          <h4>Всего заказов</h4>
                          <div className="stat-value">{stats.totalOrders}</div>
                        </div>
                      </div>
                      
                      <div className="stat-card users">
                        <div className="stat-icon">👥</div>
                        <div className="stat-info">
                          <h4>Пользователи</h4>
                          <div className="stat-value">{stats.totalUsers}</div>
                        </div>
                      </div>
                      
                      <div className="stat-card products">
                        <div className="stat-icon">👕</div>
                        <div className="stat-info">
                          <h4>Товары</h4>
                          <div className="stat-value">{stats.totalProducts}</div>
                        </div>
                      </div>
                    </div>

                    <div className="charts-grid">
                      <div className="chart-card">
                        <h4>Статусы заказов</h4>
                        <div className="status-chart">
                          <div className="chart-item">
                            <span>Завершенные</span>
                            <div className="chart-bar">
                              <div 
                                className="bar-fill completed" 
                                style={{width: `${(stats.completedOrders / stats.totalOrders) * 100}%`}}
                              ></div>
                            </div>
                            <span>{stats.completedOrders}</span>
                          </div>
                          <div className="chart-item">
                            <span>Ожидающие</span>
                            <div className="chart-bar">
                              <div 
                                className="bar-fill pending" 
                                style={{width: `${(stats.pendingOrders / stats.totalOrders) * 100}%`}}
                              ></div>
                            </div>
                            <span>{stats.pendingOrders}</span>
                          </div>
                        </div>
                      </div>

                      <div className="chart-card">
                        <h4>Средний чек</h4>
                        <div className="average-value">
                          <div className="value">${stats.averageOrderValue.toFixed(2)}</div>
                          <p>Средняя стоимость заказа</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Вкладка управления пользователями (только для админа) */}
            {activeTab === 'users' && isAdmin() && (
              <div className="users-section">
                <div className="section-header">
                  <h3>Управление пользователями</h3>
                  <div className="users-stats">
                    Всего пользователей: <strong>{allUsers.length}</strong>
                  </div>
                </div>

                <div className="users-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Имя</th>
                        <th>Email</th>
                        <th>Телефон</th>
                        <th>Роль</th>
                        <th>Дата регистрации</th>
                        <th>Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allUsers.map(userItem => (
                        <UserRow 
                          key={userItem.id}
                          user={userItem}
                          currentUser={user}
                          onEdit={handleAdminEdit}
                          onDelete={handleDeleteUser}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

// Компонент строки пользователя для админ-панели
const UserRow = ({ user, currentUser, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    role: user.role
  });

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    onEdit(user.id, editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role
    });
    setIsEditing(false);
  };

  const isCurrentUser = user.id === currentUser.id;

  return (
    <tr className={isCurrentUser ? 'current-user' : ''}>
      <td>{user.id}</td>
      <td>
        {isEditing ? (
          <div className="inline-edit">
            <input
              type="text"
              name="firstName"
              value={editForm.firstName}
              onChange={handleEditChange}
              className="small-input"
            />
            <input
              type="text"
              name="lastName"
              value={editForm.lastName}
              onChange={handleEditChange}
              className="small-input"
            />
          </div>
        ) : (
          `${user.firstName} ${user.lastName}`
        )}
      </td>
      <td>
        {isEditing ? (
          <input
            type="email"
            name="email"
            value={editForm.email}
            onChange={handleEditChange}
            className="small-input"
          />
        ) : (
          user.email
        )}
      </td>
      <td>
        {isEditing ? (
          <input
            type="tel"
            name="phone"
            value={editForm.phone}
            onChange={handleEditChange}
            className="small-input"
          />
        ) : (
          user.phone || '-'
        )}
      </td>
      <td>
        {isEditing ? (
          <select
            name="role"
            value={editForm.role}
            onChange={handleEditChange}
            className="small-input"
          >
            <option value="user">Пользователь</option>
            <option value="admin">Администратор</option>
          </select>
        ) : (
          <span className={`role-badge ${user.role}`}>
            {user.role === 'admin' ? 'Админ' : 'Пользователь'}
          </span>
        )}
      </td>
      <td>{new Date(user.createdAt).toLocaleDateString('ru-RU')}</td>
      <td>
        <div className="user-actions">
          {isEditing ? (
            <>
              <button className="action-btn save" onClick={handleSave}>💾</button>
              <button className="action-btn cancel" onClick={handleCancel}>❌</button>
            </>
          ) : (
            <>
              <button 
                className="action-btn edit" 
                onClick={() => setIsEditing(true)}
                disabled={isCurrentUser}
              >
                ✏️
              </button>
              <button 
                className="action-btn delete" 
                onClick={() => onDelete(user.id, `${user.firstName} ${user.lastName}`)}
                disabled={isCurrentUser}
              >
                🗑️
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

export default Profile;