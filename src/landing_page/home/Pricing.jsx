import React from "react";

const Pricing = () => {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        
        {/* LEFT CONTENT */}
        <div className="col-12 col-md-5 mb-4 mb-md-0">
          <h1 className="mb-3 fs-2">Unbeatable pricing</h1>

          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <a href="#" className="text-decoration-none">
            See Pricing{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>
        </div>

        {/* RIGHT PRICING BOXES */}
        <div className="col-12 col-md-7">
          <div className="row text-center">
            
            <div className="col-12 col-sm-6 mb-3 mb-sm-0">
              <div className="p-4 border h-100">
                <h1 className="mb-3">₹0</h1>
                <p className="mb-0">
                  Free equity delivery and
                  <br />
                  direct mutual funds
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6">
              <div className="p-4 border h-100">
                <h1 className="mb-3">₹20</h1>
                <p className="mb-0">Intraday and F&amp;O</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
