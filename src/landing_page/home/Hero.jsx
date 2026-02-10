import React from "react";

const Hero = () => {
  return (
    <div className="container-fluid px-3 px-md-5 py-4 py-md-5 mb-5">
      <div className="row justify-content-center text-center">
        <div className="col-12">
          <img
            src="media/images/homeHero.png"
            alt="Hero Image"
            className="img-fluid mb-4"
          />

          <h1 className="mt-2">Invest in everything</h1>

          <p className="text-muted mb-4">
            Online platform to invest in stocks, derivatives, mutual funds, and
            more
          </p>

          <button className="btn btn-primary btn-lg px-4">
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
