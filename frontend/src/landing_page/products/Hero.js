import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="row text-center mt-5 p-5">
        <h1>Zerodha Products</h1>
        <h4 className="text-muted mt-3 fs-4">Sleek, modern, and intuitive trading platforms</h4>
        <p className="fs-5 mt-3 mb-5">
          Check out our{" "}
          <a
            href="https://zerodha.com/investments"
            className="fs-5"
            style={{ textDecoration: "none" }}
          >
            investment offerings{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
