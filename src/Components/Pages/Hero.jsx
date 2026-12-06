import React from 'react'
import "./Hero.css"
const Hero = () => {
  return (

    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">WELCOME TO OUR SALON</span>

        <h1>
          Beauty & Care <br />
          <span>At Your Service</span>
        </h1>

        <p>
          Discover professional salon services designed
          to make you feel confident, fresh and beautiful.
          Book your favorite service today!
        </p>

        <div className="hero-buttons">
          <button className="hero-book">Book Appointment</button>
          <button className="hero-explore">Explore Services</button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700"
          alt="Salon interior"
        />
      </div>
    </section>
  );
};



export default Hero