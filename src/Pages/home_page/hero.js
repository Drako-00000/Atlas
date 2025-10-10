import React from "react";
import "./hero.css";
import HeroBox from "./hero_box";

function Hero() {
  return (
    <div className="container-fluid p-5 hero-section align-items-center">
      <div className="hero-content">
        <p className="tag fst-italic">Global Trade. Without the Blindfolds</p>
        <div>
          <div className="mt-4">
            <h3 className="fst-italic fs-2">Your Gateway To</h3>
            <h1 className="fw-bold fs-1 mt-2">Indian Ports</h1>
            <p className="text-muted fs-5 mt-4">
              Verified suppliers, transparent pricing, and smarter logistics —
              built for businesses everywhere.
            </p>
          </div>
          <div className="col">
            <div className="row">
              <HeroBox logo="" mainText="50+" subText="Indian Ports" />
              <HeroBox logo="" mainText="10k+" subText="Successful Bookings" />
              <HeroBox logo="" mainText="24/7" subText="Support" />
            </div>
          </div>
          <div className="col">
            <button className="btn btn-primary hero-button px-4 py-2 mt-4">
              I'm a Buyer
            </button>
            <button className="btn btn-outline-primary hero-button-outline px-4 py-2 mt-4 ms-3">
              I'm a Supplier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
