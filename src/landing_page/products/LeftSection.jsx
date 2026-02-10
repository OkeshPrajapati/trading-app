import React from "react";

const LeftSection = ({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container px-3 px-md-5 mt-5">
      <div className="row align-items-center">
        {/* IMAGE */}
        <div className="col-12 col-md-6 mb-4 mb-md-0 text-center">
          <img src={imageURL} className="img-fluid" alt={productName} />
        </div>

        {/* CONTENT */}
        <div className="col-12 col-md-6">
          <h1 className="mb-3">{productName}</h1>

          <p className="text-muted">{productDesription}</p>

          {/* LINKS */}
          <div className="d-flex flex-wrap gap-4 mt-3">
            <a href={tryDemo} className="text-decoration-none">
              Try Demo
            </a>
            <a href={learnMore} className="text-decoration-none">
              Learn More
            </a>
          </div>

          {/* STORE BADGES */}
          <div className="d-flex flex-wrap gap-4 mt-4">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                style={{ height: "45px" }}
              />
            </a>

            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="App Store"
                style={{ height: "45px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSection;
