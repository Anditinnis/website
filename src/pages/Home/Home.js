import React from "react";
import "./Home.css";
import BestSelling from "./BestSelling";
function Home() {
  return (
    <>
      {" "}
      <div className="home">
        <div className="page">
          <div className="Fresh-Arrivals">
            <div className="Fres-p">
              <p className="Fresh">Новые поступления онлайн</p>
              <p>Откройте для себя нашу новейшую коллекцию сегодня.</p>
            </div>
            <div className="collection-p">
              <a className="collection">Посмотреть коллекцию</a>
            </div>
          </div>
          <div>
            <img className="Hero" src="../foto/Hero Image.png" alt=""></img>
          </div>
        </div>
        <div className="tre-img">
          <div>
            <img
              className="Homepage"
              src="../foto/Homepage/Delivey/Vector.svg"
              alt=""
            ></img>
            <p>Free Shipping</p>
            <p>
              Upgrade your style today and get FREE shipping on all orders!
              Don't miss out.
            </p>
          </div>
          <div>
            <img
              className="Homepage"
              src="../foto/Homepage/Vector.svg"
              alt=""
            ></img>
            <p>Free Shipping</p>
            <p>
              Upgrade your style today and get FREE shipping on all orders!
              Don't miss out.
            </p>
          </div>
          <div>
            <img
              className="Homepage"
              src="../foto/Homepage/Vector-1.svg"
              alt=""
            ></img>
            <p>Free Shipping</p>
            <p>
              Upgrade your style today and get FREE shipping on all orders!
              Don't miss out.
            </p>
          </div>
        </div>
        <div>
          <BestSelling />
        </div>
        <div className="page">
          <div className="Fresh-Arrivals">
            <div className="Fres-p">
              <p className="Fresh">Посетите наш модный рай!</p>
              <p>
                Окунитесь в мир стиля и изучите нашу разнообразную коллекцию
                категорий одежды.
              </p>
            </div>
            <div className="collection-p">
              <a className="collection">Начать просмотр</a>
            </div>
          </div>
          <div>
            <img className="Hero" src="../foto/Category Image.png" alt=""></img>
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;
