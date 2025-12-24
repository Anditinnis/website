import React from 'react';
import './About.css';

const AboutPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Анна Иванова",
      position: "Основатель & CEO",
      photo: "../foto/team-1.jpg",
      description: "Основала компанию в 2015 году с целью создания качественной и доступной одежды",
      experience: "8 лет в индустрии моды"
    },
    {
      id: 2,
      name: "Максим Петров",
      position: "Главный дизайнер",
      photo: "../foto/team-2.jpg",
      description: "Создает уникальные принты и следит за трендами в мире футболок",
      experience: "6 лет в дизайне"
    },
    {
      id: 3,
      name: "Елена Сидорова",
      position: "Менеджер по качеству",
      photo: "../foto/team-3.jpg",
      description: "Обеспечивает высокое качество каждой футболки, которая покидает наш склад",
      experience: "5 лет в контроле качества"
    },
    {
      id: 4,
      name: "Дмитрий Козлов",
      position: "Руководитель отдела продаж",
      photo: "../foto/team-4.jpg",
      description: "Помогает клиентам найти идеальную футболку и обеспечивает лучший сервис",
      experience: "7 лет в продажах"
    },
    {
      id: 5,
      name: "Ольга Новикова",
      position: "Маркетолог",
      photo: "../foto/team-5.jpg",
      description: "Рассказывает миру о наших amazing футболках через социальные сети",
      experience: "4 года в маркетинге"
    },
    {
      id: 6,
      name: "Иван Смирнов",
      position: "Логист",
      photo: "../foto/team-6.jpg",
      description: "Обеспечивает быструю доставку ваших заказов в любую точку страны",
      experience: "6 лет в логистике"
    }
  ];

  const milestones = [
    {
      year: "2015",
      title: "Основание компании",
      description: "Небольшой магазин в центре города с 10 моделями футболок"
    },
    {
      year: "2017",
      title: "Запуск онлайн-магазина",
      description: "Начали продавать через интернет по всей стране"
    },
    {
      year: "2019",
      title: "Расширение ассортимента",
      description: "Добавили премиум линейку и экологичные материалы"
    },
    {
      year: "2021",
      title: "Международные поставки",
      description: "Начали доставлять заказы в страны СНГ и Европу"
    },
    {
      year: "2023",
      title: "100,000+ довольных клиентов",
      description: "Достигли важной вехи - более 100 тысяч счастливых покупателей"
    }
  ];

  const values = [
    {
      icon: "🎨",
      title: "Креативность",
      description: "Мы создаем уникальные дизайны, которые отражают индивидуальность каждого клиента"
    },
    {
      icon: "✓",
      title: "Качество",
      description: "Используем только лучшие материалы и контролируем каждый этап производства"
    },
    {
      icon: "🌱",
      title: "Устойчивость",
      description: "Заботимся об экологии, используя органический хлопок и перерабатываемые материалы"
    },
    {
      icon: "❤️",
      title: "Забота о клиентах",
      description: "Наши клиенты - наша семья. Мы всегда готовы помочь и выслушать ваши пожелания"
    }
  ];

  return (
    <div className="about-page">
      {/* Герой секция */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>О нашем бренде</h1>
          <p className="hero-subtitle">
            С 2015 года мы создаем футболки, которые становятся частью вашего стиля и истории
          </p>
        </div>
        <div className="hero-image">
          <img src="../foto/about-hero.jpg" alt="Наша команда" />
        </div>
      </section>

      {/* Наши ценности */}
      <section className="values-section">
        <div className="container">
          <h2>Наши ценности</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наша история */}
      <section className="history-section">
        <div className="container">
          <h2>Наша история</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="milestone">
                <div className="milestone-year">{milestone.year}</div>
                <div className="milestone-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наша команда */}
      <section className="team-section">
        <div className="container">
          <h2>Наша команда</h2>
          <p className="team-description">
            Знакомьтесь с талантливыми людьми, которые делают наш бренд особенным
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-photo">
                  <img src={member.photo} alt={member.name} />
                  <div className="team-overlay">
                    <p>{member.experience}</p>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-bio">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наш офис */}
      <section className="office-section">
        <div className="container">
          <h2>Наш офис и производство</h2>
          <div className="office-content">
            <div className="office-info">
              <h3>Современное пространство для творчества</h3>
              <p>
                Наш офис расположен в самом сердце города - это место, где рождаются 
                лучшие идеи и создаются уникальные дизайны. Мы создали комфортную 
                атмосферу, которая вдохновляет нашу команду на создание продуктов, 
                которые вы полюбите.
              </p>
              <div className="office-features">
                <div className="feature">
                  <strong>Площадь:</strong> 500 м²
                </div>
                <div className="feature">
                  <strong>Команда:</strong> 25+ специалистов
                </div>
                <div className="feature">
                  <strong>Локация:</strong> Центр города
                </div>
                <div className="feature">
                  <strong>Основан:</strong> 2015 год
                </div>
              </div>
            </div>
            <div className="office-gallery">
              <div className="gallery-main">
                <img src="../foto/office-1.jpg" alt="Главный зал офиса" />
              </div>
              <div className="gallery-secondary">
                <img src="../foto/office-2.jpg" alt="Зона отдыха" />
                <img src="../foto/office-3.jpg" alt="Производственный цех" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Статистика */}
      <section className="stats-section">
        <div className="container">
          <h2>Мы в цифрах</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">8+</div>
              <div className="stat-label">лет на рынке</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100,000+</div>
              <div className="stat-label">довольных клиентов</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">уникальных моделей</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">стран доставки</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA секция */}
      <section className="cta-section">
        <div className="container">
          <h2>Готовы найти свою идеальную футболку?</h2>
          <p>Присоединяйтесь к семье из 100,000+ довольных клиентов</p>
          <button className="cta-button" onClick={() => window.location.href = '/tshirts'}>
            Перейти к покупкам
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;