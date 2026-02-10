import React from "react";

const Hero = () => {
  return (
    <div className="container px-3 px-md-4 py-3">
      <div className="row align-items-start">
        {/* LEFT */}
        <div className="col-12 col-md-9 mb-3 mb-md-0">
          <h2 className="mb-3">Support Portal</h2>

          <div className="position-relative">
            <input
              type="search"
              className="form-control ps-5"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
            />
            <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
              🔍
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-12 col-md-3 d-flex justify-content-md-end">
          <button className="btn btn-primary w-80 w-md-auto mt-2 mt-md-1">
            My tickets
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
