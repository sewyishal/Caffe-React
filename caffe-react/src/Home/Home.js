import React from "react";
import coffeeImg from "../assets/coffee.jpg";
import pieImg from "../assets/pie.jpg";
import HomeCSS from "./Home.css";
const Home = () => {
  return (
    <div>
      <body>
        <div className="menu">
          <h1>CAMPER CAFE</h1>
          <p class="established">Est. 2020</p>
          <hr />
          <section>
            <h2>Coffee</h2>
            <img src={coffeeImg} alt="coffee icon" />
            <article class="item">
              <p class="flavor">French Vanilla</p>
              <p class="price">3.00</p>
            </article>
            <article class="item">
              <p class="flavor">Caramel Macchiato</p>
              <p class="price">3.75</p>
            </article>
            <article class="item">
              <p class="flavor">Pumpkin Spice</p>
              <p class="price">3.50</p>
            </article>
            <article class="item">
              <p class="flavor">Hazelnut</p>
              <p class="price">4.00</p>
            </article>
            <article class="item">
              <p class="flavor">Mocha</p>
              <p class="price">4.50</p>
            </article>
          </section>
          <section>
            <h2>Desserts</h2>
            <img src={pieImg} alt="pie icon" />
            <article class="item">
              <p class="dessert">Donut</p>
              <p class="price">1.50</p>
            </article>
            <article class="item">
              <p class="dessert">Cherry Pie</p>
              <p class="price">2.75</p>
            </article>
            <article class="item">
              <p class="dessert">Cheesecake</p>
              <p class="price">3.00</p>
            </article>
            <article class="item">
              <p class="dessert">Cinnamon Roll</p>
              <p class="price">2.50</p>
            </article>
          </section>

          <hr class="bottom-line" />
          <footer>
            <address>
              <p>
                <a href="https://www.freecodecamp.org" target="_blank">
                  Visit our website
                </a>
              </p>
              <p class="address">123 Free Code Camp Drive</p>
            </address>
          </footer>
        </div>
      </body>
    </div>
  );
};

export default Home;
