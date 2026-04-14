import { Link } from "react-router-dom";
import "./home.css";
import heroImage from "/heroImg.jpg";

const Home = () => {
  return (
    <div className="home-master-container">
      <section className="home-hero-section">
        <img
          src={heroImage}
          alt="Three Seasons Cafe"
          className="home-hero-image"
        />
        <div className="home-hero-overlay">
          <div className="home-hero-text-box">
            <h1 className="home-hero-title">Welcome to Three Seasons Cafe</h1>
            <p className="home-hero-subtitle">
              Great food, warm atmosphere, and memorable events all in one
              place.
            </p>
          </div>
        </div>
      </section>

      <div className="home-sections-container">
        <section className="home-info-section">
          <div className="home-info-text">
            <div className="home-info-eyebrow">Dining</div>
            <h2 className="home-info-title">Explore Our Cafe Menu</h2>
            <p className="home-info-description">
              Discover a wide variety of soups, salads, appetizers, sandwiches,
              wraps, burgers, seafood, and desserts. Whether you are joining us
              for a quick lunch or a relaxed dinner, our menu offers something
              for everyone.
            </p>
            <Link to="/menu" className="home-info-button">
              View Menu
            </Link>
          </div>

          <div className="home-info-image-placeholder">
            <img
              src="/cafe.webp"
              alt="Cafe menu"
              className="home-section-image"
            />
          </div>
        </section>

        <section className="home-info-section reverse">
          <div className="home-info-text">
            <div className="home-info-eyebrow">Events</div>
            <h2 className="home-info-title">Host Your Next Event With Us</h2>
            <p className="home-info-description">
              From private parties to celebrations and gatherings, our event
              spaces provide a welcoming setting for groups of different sizes.
              Let us help create a memorable experience for your guests.
            </p>
            <Link to="/events" className="home-info-button">
              Learn More
            </Link>
          </div>

          <div className="home-info-image-placeholder">
            <img
              src="/eventImg.png"
              alt="Cafe menu"
              className="home-section-image"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
