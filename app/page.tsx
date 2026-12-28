"use client";
import { useState } from "react";

const services = [
  ["Skin Fade", "45 min · Consultation included", "$35"],
  ["Classic Haircut", "40 min · Wash & style", "$30"],
  ["Beard Trim & Shape", "25 min · Razor finish", "$20"],
  ["Hot Towel Shave", "40 min · Traditional shave", "$30"],
  ["Kids Cut", "30 min · Under 12", "$25"],
  ["Fade + Beard Combo", "60 min · Full service", "$50"],
];

const barbers = [
  ["Marcus Reed", "Master Barber · Skin Fades", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80"],
  ["Jay Carter", "Barber · Beard Design", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80"],
  ["Dre Williams", "Barber · Classic Cuts", "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80"],
];

const reviews = [
  ["Best fade I've had in Charlotte. Booked online, sat down on time, zero waiting.", "Terrence M."],
  ["Clean shop, professional barbers, and the hot towel shave is elite.", "Chris D."],
  ["I drive 25 minutes past other shops to come here. Worth every dollar.", "Anthony R."],
];

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <main>
      <header>
        <div className="wrap nav">
          <a className="logo" href="#">FADE<span>DISTRICT</span> 💈</a>
          <a className="btn" href="#book">Book Now</a>
        </div>
      </header>

      <div className="wrap hero">
        <div>
          <p className="eyebrow">CHARLOTTE, NORTH CAROLINA</p>
          <h1>Sharp cuts.<br /><em>No waiting.</em></h1>
          <p className="lead">Premium fades, beard design and hot towel shaves. Book your barber in under 60 seconds.</p>
          <div className="hero-actions">
            <a className="btn" href="#book">Book Appointment</a>
            <a className="btn btn-outline" href="tel:+17045550142">Call Shop</a>
          </div>
          <p className="rating"><b>★★★★★ 4.9</b> · 480+ Google reviews</p>
        </div>
        <img className="hero-img" src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80" alt="Barber giving a premium haircut" />
      </div>

      <div className="strip">WALK-INS WELCOME · ONLINE BOOKING · TUE–SAT 9AM–7PM</div>

      <section className="wrap">
        <p className="eyebrow">SERVICES</p>
        <h2>Services & Prices</h2>
        <p className="sub">Transparent pricing. No surprises at the register.</p>
        <div className="services">
          {services.map(([name, desc, price]) => (
            <div className="service" key={name}>
              <div><h3>{name}</h3><p>{desc}</p></div>
              <div className="dots" />
              <div className="price">{price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <p className="eyebrow">THE TEAM</p>
        <h2>Meet Your Barbers</h2>
        <p className="sub">Pick your barber, pick your time. We handle the rest.</p>
        <div className="grid3">
          {barbers.map(([name, role, img]) => (
            <div className="card" key={name}>
              <img src={img} alt={name} />
              <div className="card-body"><h3>{name}</h3><p>{role}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <p className="eyebrow">REVIEWS</p>
        <h2>Clients Talk</h2>
        <p className="sub">Real reviews from real chairs.</p>
        <div className="grid3">
          {reviews.map(([text, name]) => (
            <div className="card review" key={name}>
              <div className="stars">★★★★★</div>
              <p>“{text}”</p>
              <b>{name}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" id="book">
        <div className="booking">
          <p className="eyebrow">RESERVE YOUR CHAIR</p>
          <h2>Book Appointment</h2>
          <p className="sub">Send a request and we will text you to confirm.</p>
          {sent ? (
            <p className="success">✓ Request received. We will text you shortly to confirm your appointment.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <input required placeholder="Your name" />
              <input required placeholder="Phone number" type="tel" />
              <select>{services.map(([name, , price]) => <option key={name}>{name} · {price}</option>)}</select>
              <select><option>Any barber</option>{barbers.map(([name]) => <option key={name}>{name}</option>)}</select>
              <input required type="datetime-local" />
              <input placeholder="Notes (optional)" />
              <button className="btn" type="submit">Request Booking</button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p className="logo">FADE<span>DISTRICT</span> 💈</p>
          <p>1420 Central Ave, Charlotte, NC 28205<br />Tue–Sat · 9am–7pm · (704) 555-0142</p>
        </div>
      </footer>

      <div className="mobile-bar">
        <a href="tel:+17045550142">Call Shop</a>
        <a href="#book">Book Now</a>
      </div>
    </main>
  );
}
