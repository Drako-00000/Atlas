import React from "react";
import "./hero_box.css";

function HeroBox({ logo, mainText, subText }) {
  return (
    <div className="col-4 box p-3">
      <div className="row">
        <div className="box-container">
          <div className="hero-box">
            <h3 className="hero-box-main-text text-center">
              <icon></icon>
              {mainText}
              <span>
                <p className="hero-box-sub-text fs-6 text-center text-muted">
                  {subText}
                </p>
              </span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroBox;
