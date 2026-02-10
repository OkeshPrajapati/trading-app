import React from "react";

const Team = () => {
  return (
    <div className="container px-3 px-md-5">
      
      {/* TITLE */}
      <div className="row mt-5 pt-4 border-top">
        <div className="col-12">
          <h1 className="text-center">People</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="row mt-4 text-muted align-items-center" style={{ lineHeight: "1.8" }}>
        
        {/* IMAGE + NAME */}
        <div className="col-12 col-md-5 text-center mb-4 mb-md-0">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle"
            style={{ maxWidth: "220px" }}
          />
          <h4 className="mt-4">Nithin Kamath</h4>
          <h6 className="text-secondary">Founder, CEO</h6>
        </div>

        {/* BIO */}
        <div className="col-12 col-md-7">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>

          <p>Playing basketball is his zen.</p>

          <p>
            Connect on{" "}
            <a href="#" className="text-decoration-none">
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
