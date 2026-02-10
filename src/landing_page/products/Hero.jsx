import React from "react";

const Hero = () => {
  return (
    <div className="container px-3 px-md-5 border-bottom mb-4 mb-md-5">
      <div className="text-center mt-4 mt-md-5 py-3">
        <h1>Technology</h1>

        <h3 className="text-muted mt-3 fs-5 fs-md-4">
          Sleek, modern and intuitive trading platforms
        </h3>

        <p className="mt-3 mb-4 mb-md-5">
          Check out our{" "}
          <a href="" className="text-decoration-none">
            investment offerings{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>
        </p>
      </div>
    </div>
  );
};

export default Hero;
