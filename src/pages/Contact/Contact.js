import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Имитация отправки формы
    setTimeout(() => {
      alert('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="contact-page">
      {/* Hero секция */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1 className="hero-title">Свяжитесь с нами</h1>
          <p className="hero-subtitle">
            Готовы ответить на ваши вопросы и помочь с выбором
          </p>
        </div>
        <div className="hero-decoration">
          <div className="decoration-circle"></div>
          <div className="decoration-circle"></div>
        </div>
      </section>

      <div className="contact-container">
        {/* Контактная информация */}
        <div className="contact-info-section">
          <div className="info-card">
            <h2>Наши контакты</h2>
            <p className="info-description">
              Мы всегда рады помочь вам! Свяжитесь с нами удобным способом.
            </p>
            
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">
                  <span className="icon">📞</span>
                </div>
                <div className="contact-details">
                  <h3>Телефон</h3>
                  <p>+7 (999) 123-45-67</p>
                  <span className="contact-note">Ежедневно с 9:00 до 21:00</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <span className="icon">📧</span>
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>info@ecommerce.ru</p>
                  <span className="contact-note">Ответим в течение 2 часов</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <span className="icon">📍</span>
                </div>
                <div className="contact-details">
                  <h3>Адрес</h3>
                  <p>Москва, ул. Тверская, д. 15</p>
                  <span className="contact-note">Пн-Пт с 10:00 до 19:00</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <span className="icon">💬</span>
                </div>
                <div className="contact-details">
                  <h3>Соцсети</h3>
                  <div className="social-links">
                    <a href="#" className="social-link">Telegram</a>
                    <a href="#" className="social-link">WhatsApp</a>
                    <a href="#" className="social-link">VK</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Карта */}
          <div className="map-card">
            <h3>Мы на карте</h3>
            <div className="map-placeholder">
              <div className="map-content">
                <span className="map-icon">🗺️</span>
                <p>Интерактивная карта</p>
                <span className="map-address">Москва, ул. Тверская, д. 15</span>
              </div>
            </div>
          </div>
        </div>

        {/* Форма обратной связи */}
        <div className="contact-form-section">
          <div className="form-card">
            <div className="form-header">
              <h2>Напишите нам</h2>
              <p>Заполните форму и мы свяжемся с вами в ближайшее время</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Имя *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+7 (999) 999-99-99"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Тема</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Выберите тему</option>
                    <option value="order">Вопрос по заказу</option>
                    <option value="product">Вопрос о товаре</option>
                    <option value="delivery">Доставка и оплата</option>
                    <option value="return">Возврат и обмен</option>
                    <option value="other">Другое</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Сообщение *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Опишите ваш вопрос или пожелание..."
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Отправка...
                  </>
                ) : (
                  'Отправить сообщение'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ секция */}
      <section className="faq-section">
        <div className="faq-container">
          <h2>Частые вопросы</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Как оформить заказ?</h3>
              <p>Выберите товары, добавьте в корзину и заполните форму заказа. Мы свяжемся для подтверждения.</p>
            </div>
            <div className="faq-item">
              <h3>Какие способы доставки?</h3>
              <p>Курьерская доставка, самовывоз, почта России. Сроки от 1 до 7 дней.</p>
            </div>
            <div className="faq-item">
              <h3>Можно ли вернуть товар?</h3>
              <p>Да, в течение 14 дней с момента получения заказа.</p>
            </div>
            <div className="faq-item">
              <h3>Есть ли скидки?</h3>
              <p>Да, для постоянных клиентов и при заказе от 5000 рублей.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;