import React from "react";

const Brokerage = () => {
  return (
    <div className="container px-3 px-md-5">
      <div className="row py-4 py-md-5 mt-5 text-center border-top">
        {/* LEFT */}
        <div className="col-12 col-md-8 mb-4 mb-md-0">
          <a href="" className="text-decoration-none">
            <h3 className="fs-5 mb-3">Brokerage calculator</h3>
          </a>

          <ul
            className="text-muted text-start"
            style={{ lineHeight: "1.9", fontSize: "14px" }}
          >
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST
              per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20.
            </li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="col-12 col-md-4 d-flex align-items-start justify-content-md-center">
          <a href="" className="text-decoration-none">
            <h3 className="fs-5">List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Brokerage;
