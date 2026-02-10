import React from "react";

const Footer = () => {
  return (
    <footer className="bg-light">
      <div className="container-fluid border-top px-3 px-md-5 py-4 mt-5">
        
        {/* TOP LINKS */}
        <div className="row">
          
          {/* LOGO + COPYRIGHT */}
          <div className="col-12 col-md-3 mb-4">
            <img
              src="media/images/logo.svg"
              alt="Logo"
              className="img-fluid mb-3"
              style={{ maxWidth: "150px" }}
            />
            <p className="text-muted small">
              &copy; 2010 – 2024, Not Zerodha Broking Ltd.  
              All rights reserved.
            </p>
          </div>

          {/* COMPANY */}
          <div className="col-6 col-md-3 mb-4">
            <p className="fw-semibold">Company</p>
            <a href="#" className="d-block text-decoration-none mb-1">About</a>
            <a href="#" className="d-block text-decoration-none mb-1">Products</a>
            <a href="#" className="d-block text-decoration-none mb-1">Pricing</a>
            <a href="#" className="d-block text-decoration-none mb-1">Referral programme</a>
            <a href="#" className="d-block text-decoration-none mb-1">Careers</a>
            <a href="#" className="d-block text-decoration-none mb-1">Zerodha.tech</a>
            <a href="#" className="d-block text-decoration-none mb-1">Press & media</a>
            <a href="#" className="d-block text-decoration-none">Zerodha cares (CSR)</a>
          </div>

          {/* SUPPORT */}
          <div className="col-6 col-md-3 mb-4">
            <p className="fw-semibold">Support</p>
            <a href="#" className="d-block text-decoration-none mb-1">Contact</a>
            <a href="#" className="d-block text-decoration-none mb-1">Support portal</a>
            <a href="#" className="d-block text-decoration-none mb-1">Z-Connect blog</a>
            <a href="#" className="d-block text-decoration-none mb-1">List of charges</a>
            <a href="#" className="d-block text-decoration-none">Downloads & resources</a>
          </div>

          {/* ACCOUNT */}
          <div className="col-12 col-md-3 mb-4">
            <p className="fw-semibold">Account</p>
            <a href="#" className="d-block text-decoration-none mb-1">Open an account</a>
            <a href="#" className="d-block text-decoration-none mb-1">Fund transfer</a>
            <a href="#" className="d-block text-decoration-none">60 day challenge</a>
          </div>
        </div>

        {/* LEGAL TEXT */}
        <div className="mt-4 text-muted small">
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078.
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
