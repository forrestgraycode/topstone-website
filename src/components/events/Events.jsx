import "./events.css";
import image from "./eventsImage.png";

const Events = () => {
  return (
    <div className="events-page">
      <div className="events-master-container">
        <div className="events-text-section">
          <div className="events-heading">
            Hosting Your Event At Three Seasons
          </div>

          <div className="events-paragraph">
            Three Seasons Cafe has a full bar and grill room overlooking our
            scenic golf course. Our private dining room on the main level is a
            perfect location for parties up to 50 people, and our lower level
            banquet facility can accommodate up to 175 guests.
          </div>

          <div className="events-subheading">
            <i>
              In addition to golf outings, we specialize in all events
              including:
            </i>
          </div>

          <ul className="events-list">
            <li>Wedding Receptions</li>
            <li>Retirement Parties</li>
            <li>Holiday Parties</li>
            <li>Reunions</li>
            <li>Bridal Showers</li>
            <li>Bereavements</li>
            <li>Sports Banquets</li>
          </ul>

          <div className="events-paragraph">
            Thank you for taking the time to consider Three Seasons Cafe for
            your special occasion. Please do not hesitate to contact us directly
            with any questions you may have.
          </div>
        </div>

        <div className="events-infosection">
          <img
            className="infosection-image"
            src={image}
            alt="Three Seasons events"
          />

          <div className="infosection-text">
            <div className="text-title">Events</div>
            <div className="text-body">
              Check out all we have to offer for your special day.
            </div>
          </div>

          <div className="infosection-link">
            <a
              className="infosection-btn"
              href="/BanquetMenu.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Banquet Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
