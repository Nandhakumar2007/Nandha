
import  { useState } from "react";

const countries = [
  {
    name: "France",
    flag: "🇫🇷",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "Discover the beauty of Paris and French culture.",
    places: ["Eiffel Tower", "Louvre Museum", "Palace of Versailles"],
    food: "Croissant, Baguette",
    currency: "Euro (€)",
    language: "French",
    price: 45000
  },
  {
    name: "Japan",
    flag: "🇯🇵",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    description: "Explore Japanese traditions and modern cities.",
    places: ["Mount Fuji", "Tokyo Tower", "Kyoto Temples"],
    food: "Sushi, Ramen",
    currency: "Japanese Yen (¥)",
    language: "Japanese",
    price: 55000
  },
  {
    name: "Switzerland",
    flag: "🇨🇭",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
    description: "Enjoy beautiful mountains and peaceful lakes.",
    places: ["Matterhorn", "Lake Geneva", "Interlaken"],
    food: "Swiss Chocolate, Fondue",
    currency: "Swiss Franc",
    language: "German, French",
    price: 65000
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800",
    description: "Experience Italian food, art and history.",
    places: ["Colosseum", "Venice", "Leaning Tower of Pisa"],
    food: "Pizza, Pasta",
    currency: "Euro (€)",
    language: "Italian",
    price: 50000
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800",
    description: "Explore a modern city with amazing attractions.",
    places: ["Marina Bay Sands", "Sentosa Island", "Gardens by the Bay"],
    food: "Laksa, Chicken Rice",
    currency: "Singapore Dollar",
    language: "English, Malay, Mandarin, Tamil",
    price: 30000
  },
  {
    name: "India",
    flag: "🇮🇳",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
    description: "Discover India's culture and heritage.",
    places: ["Taj Mahal", "Jaipur Palace", "Kerala Backwaters"],
    food: "Biryani, Dosa",
    currency: "Indian Rupee (₹)",
    language: "Hindi, English and regional languages",
    price: 15000
  }
];

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [bookingCountry, setBookingCountry] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("1");
  const [message, setMessage] = useState("");

  function goHome() {
    setSelectedCountry(null);
    setBookingCountry(null);
    setMessage("");
  }

  function openBooking(country) {
    setBookingCountry(country);
    setSelectedCountry(null);
    setMessage("");
  }

  function submitBooking(event) {
    event.preventDefault();

    setMessage(
      `Thank you, ${name}! Your ${bookingCountry.name} tour request has been submitted.`
    );

    setName("");
    setEmail("");
    setDate("");
    setTravellers("1");
  }

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f6f7fc;
          color: #202447;
        }

        button, input, select {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 8%;
          background: white;
          box-shadow: 0 3px 15px #20204012;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .logo {
          margin: 0;
          color: #5546c7;
          font-size: 25px;
        }

        .btn {
          padding: 12px 18px;
          background: #5546c7;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: bold;
          transition: 0.2s;
        }

        .btn:hover {
          background: #3d319d;
          transform: translateY(-2px);
        }

        .hero {
          min-height: 440px;
          display: flex;
          align-items: center;
          padding: 65px 9%;
          color: white;
          background:
            linear-gradient(90deg, #171d48e8, #171d4840),
            url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600")
            center/cover;
        }

        .hero-content {
          max-width: 650px;
        }

        .tagline {
          color: #7968ec;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .hero .tagline {
          color: #e1dcff;
        }

        .hero h1 {
          font-size: clamp(36px, 5vw, 55px);
          line-height: 1.2;
        }

        .hero h1 span {
          color: #d6ccff;
        }

        .hero p {
          line-height: 1.8;
        }

        .hero .btn {
          display: inline-block;
          margin-top: 12px;
          text-decoration: none;
        }

        .section {
          padding: 50px 8%;
          text-align: center;
        }

        .section h2 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .subtext {
          color: #777b91;
          line-height: 1.7;
        }

        .country-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          margin-top: 30px;
          text-align: left;
        }

        .country-card {
          overflow: hidden;
          border-radius: 16px;
          background: white;
          box-shadow: 0 5px 20px #25284b12;
          transition: 0.25s;
        }

        .country-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 28px #25284b20;
        }

        .country-card img {
          display: block;
          width: 100%;
          height: 190px;
          object-fit: cover;
        }

        .card-content {
          padding: 20px;
        }

        .flag {
          font-size: 28px;
          border: none;
          background: transparent;
          padding: 0;
        }

        .card-content h3 {
          margin: 10px 0;
          font-size: 22px;
        }

        .card-content p {
          min-height: 42px;
          color: #777b91;
          line-height: 1.6;
        }

        .details-section {
          padding: 35px 8% 55px;
        }

        .back-btn {
          margin-bottom: 20px;
          padding: 10px 15px;
          border: 1px solid #dcd9f6;
          border-radius: 8px;
          background: white;
          color: #5546c7;
          font-weight: bold;
        }

        .details-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
          border-radius: 18px;
          background: white;
          box-shadow: 0 5px 25px #25284b12;
        }

        .details-image {
          width: 100%;
          height: 100%;
          min-height: 420px;
          object-fit: cover;
        }

        .details-content {
          padding: 30px;
        }

        .details-content h1 {
          font-size: 32px;
        }

        .details-content h3 {
          margin-top: 24px;
        }

        .details-content li {
          margin-bottom: 10px;
          color: #666b83;
        }

        .price {
          color: #5546c7;
          margin-top: 25px;
        }

        .price small {
          font-size: 13px;
          font-weight: normal;
        }

        .booking-section {
          max-width: 600px;
          margin: 35px auto 60px;
          padding: 0 20px;
        }

        .booking-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 30px;
          border-radius: 18px;
          background: white;
          box-shadow: 0 8px 30px #25284b12;
        }

        .booking-form h2 {
          margin: 0;
          font-size: 28px;
        }

        .booking-form label {
          margin-top: 8px;
          font-weight: bold;
          font-size: 14px;
        }

        .booking-form input,
        .booking-form select {
          width: 100%;
          padding: 12px;
          border: 1px solid #dcddec;
          border-radius: 8px;
          background: white;
        }

        .booking-form input:focus,
        .booking-form select:focus {
          outline: 2px solid #a9a0ff;
          border-color: #5546c7;
        }

        .success {
          padding: 12px;
          border-radius: 8px;
          background: #e6f8ed;
          color: #17663b;
          line-height: 1.5;
        }

        .footer {
          padding: 30px 20px;
          background: #202447;
          color: white;
          text-align: center;
        }

        .footer p {
          color: #d9daeb;
          font-size: 13px;
        }

        @media (max-width: 850px) {
          .country-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .details-card {
            grid-template-columns: 1fr;
          }

          .details-image {
            height: 280px;
            min-height: 0;
          }
        }

        @media (max-width: 550px) {
          .navbar {
            padding: 16px 5%;
          }

          .logo {
            font-size: 21px;
          }

          .hero {
            min-height: 400px;
            padding: 40px 7%;
          }

          .hero h1 {
            font-size: 36px;
          }

          .section {
            padding: 40px 6%;
          }

          .section h2 {
            font-size: 27px;
          }

          .country-grid {
            grid-template-columns: 1fr;
          }

          .details-section {
            padding: 25px 5%;
          }

          .details-content {
            padding: 22px;
          }

          .details-content h1 {
            font-size: 27px;
          }

          .booking-form {
            padding: 22px;
          }
        }
      `}</style>

      <nav className="navbar">
        <h2 className="logo">🌍 World Tour</h2>
        <button className="btn" onClick={goHome}>
          Home
        </button>
      </nav>

      {bookingCountry ? (
        <section className="booking-section">
          <button
            className="back-btn"
            onClick={() => {
              setSelectedCountry(bookingCountry);
              setBookingCountry(null);
              setMessage("");
            }}
          >
            ← Back to Country
          </button>

          <form className="booking-form" onSubmit={submitBooking}>
            <p className="tagline">PLAN YOUR JOURNEY</p>
            <h2>Book Your Tour</h2>
            <h3>
              {bookingCountry.flag} {bookingCountry.name}
            </h3>

            <p>
              Package estimate: ₹
              {bookingCountry.price.toLocaleString("en-IN")} per person
            </p>

            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="date">Travel Date</label>
            <input
              id="date"
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <label htmlFor="travellers">Number of Travellers</label>
            <select
              id="travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} Traveller{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>

            <h3 className="price">
              Estimated Total: ₹
              {(bookingCountry.price * Number(travellers)).toLocaleString("en-IN")}
            </h3>

            <button className="btn" type="submit">
              Submit Booking
            </button>

            {message && (
              <p className="success" role="status">
                {message}
              </p>
            )}
          </form>
        </section>
      ) : selectedCountry ? (
        <section className="details-section">
          <button className="back-btn" onClick={goHome}>
            ← Back to Countries
          </button>

          <div className="details-card">
            <img
              className="details-image"
              src={selectedCountry.image}
              alt={selectedCountry.name}
            />

            <div className="details-content">
              <p className="tagline">EXPLORE DESTINATIONS</p>
              <h1>
                {selectedCountry.flag} {selectedCountry.name}
              </h1>
              <p>{selectedCountry.description}</p>

              <h3>📍 Famous Tourist Places</h3>
              <ul>
                {selectedCountry.places.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>

              <h3>🍽️ Famous Food</h3>
              <p>{selectedCountry.food}</p>

              <h3>💰 Currency</h3>
              <p>{selectedCountry.currency}</p>

              <h3>🗣️ Language</h3>
              <p>{selectedCountry.language}</p>

              <h2 className="price">
                ₹{selectedCountry.price.toLocaleString("en-IN")}
                <small> / person (demo estimate)</small>
              </h2>

              <button
                className="btn"
                onClick={() => openBooking(selectedCountry)}
              >
                Book This Tour →
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="tagline">
                YOUR NEXT ADVENTURE STARTS HERE
              </p>

              <h1>
                Explore the World,
                <br />
                <span>Discover Yourself.</span>
              </h1>

              <p>
                Discover amazing destinations, explore new cultures
                and plan your next unforgettable journey with World Tour.
              </p>

              <a href="#countries" className="btn">
                Explore Countries →
              </a>
            </div>
          </section>

          <section className="section" id="countries">
            <p className="tagline">FIND YOUR DESTINATION</p>
            <h2>Explore Popular Countries</h2>

            <p className="subtext">
              Choose your favourite destination and start your journey.
            </p>

            <div className="country-grid">
              {countries.map((country) => (
                <div className="country-card" key={country.name}>
                  <img src={country.image} alt={country.name} />

                  <div className="card-content">
                    <button
                      className="flag"
                      onClick={() => setSelectedCountry(country)}
                      aria-label={`View ${country.name}`}
                    >
                      {country.flag}
                    </button>

                    <h3>{country.name}</h3>
                    <p>{country.description}</p>

                    <button
                      className="btn"
                      onClick={() => setSelectedCountry(country)}
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <footer className="footer">
        <h3>🌍 World Tour</h3>
        <p>Explore the world. Discover new experiences.</p>
        <p>© 2026 World Tour. College Project Demo.</p>
      </footer>
    </>
  );
}

export default App;
