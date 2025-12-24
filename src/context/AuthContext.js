import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Загрузка пользователя из localStorage при запуске
  useEffect(() => {
      // Создаем тестовых пользователей если их нет
  if (!localStorage.getItem('users')) {
    const initialUsers = [
      {
        id: 1,
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        phone: '+7 (999) 999-99-99',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        firstName: 'Regular',
        lastName: 'User',
        email: 'user@example.com',
        password: 'user123',
        role: 'user',
        phone: '+7 (888) 888-88-88',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('users', JSON.stringify(initialUsers));
  }

    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Регистрация
  const register = async (userData) => {
    try {
      // В реальном приложении здесь был бы API запрос
      const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user',
        createdAt: new Date().toISOString()
      };

      // Сохраняем в localStorage (в реальном приложении - в базе данных)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = users.find(u => u.email === userData.email);
      
      if (existingUser) {
        throw new Error('Пользователь с таким email уже существует');
      }

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      // Автоматически входим после регистрации
      const token = `token_${Date.now()}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);

      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Вход
  const login = async (email, password) => {
    try {
      // В реальном приложении здесь был бы API запрос
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Неверный email или пароль');
      }

      const token = `token_${Date.now()}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);

      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Выход
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // Проверка роли
  const isAdmin = () => {
    return user?.role === 'admin';
  };

  // Обновление профиля
  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const updateUserProfile = async (userId, updatedData) => {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new Error('Пользователь не найден');
    }

    // Обновляем данные пользователя
    users[userIndex] = { ...users[userIndex], ...updatedData };
    localStorage.setItem('users', JSON.stringify(users));

    // Если обновляем текущего пользователя, обновляем state
    if (user?.id === userId) {
      const updatedUser = { ...user, ...updatedData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }

    return { success: true, user: users[userIndex] };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

  const getUserOrders = () => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  if (user?.role === 'admin') {
    return orders; // Админ видит все заказы
  }
  return orders.filter(order => order.customerEmail === user?.email);
};
// Получение всех пользователей (для админа)
const getAllUsers = () => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

const deleteUser = (userId) => {
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filteredUsers = users.filter(u => u.id !== userId);
    
    localStorage.setItem('users', JSON.stringify(filteredUsers));
    
    // Если удаляем текущего пользователя, разлогиниваем
    if (user?.id === userId) {
      logout();
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
// Получение статистики (для админа)
const getAdminStats = () => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const products = JSON.parse(localStorage.getItem('tshirts') || '[]');
  
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const completedOrders = orders.filter(order => order.status === 'completed').length;
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  
  return {
    totalUsers: users.length,
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue,
    completedOrders,
    pendingOrders,
    averageOrderValue: orders.length > 0 ? totalRevenue / orders.length : 0
  };
};

const value = {
  user,
  loading,
  register,
  login,
  logout,
  isAdmin,
  updateProfile: updateUserProfile, // Переименовали для consistency
  getUserOrders,
  getAdminStats,
  getAllUsers,
  deleteUser
};

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};