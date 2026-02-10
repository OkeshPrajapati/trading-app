import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="text-center px-3">
        <h1 className="display-4 fw-bold">404</h1>
        <h2 className="mb-3">Page not found</h2>

        <p className="text-muted mb-4">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="btn btn-primary">
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
