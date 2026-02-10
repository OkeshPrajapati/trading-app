import React from "react";

const RightSection = ({
  imageURL,
  productName,
  productDesription,
  learnMore,
}) => {
  return (
    <div className="container px-3 px-md-5 mt-5">
      <div className="row align-items-center">
        {/* CONTENT */}
        <div className="col-12 col-md-6 order-2 order-md-1 mt-4 mt-md-0">
          <h1 className="mb-3">{productName}</h1>

          <p className="text-muted">{productDesription}</p>

          <a href={learnMore} className="text-decoration-none">
            Learn More
          </a>
        </div>

        {/* IMAGE */}
        <div className="col-12 col-md-6 order-1 order-md-2 text-center">
          <img
            src={imageURL}
            className="img-fluid"
            alt={productName}
          />
        </div>
      </div>
    </div>
  );
};

export default RightSection;
