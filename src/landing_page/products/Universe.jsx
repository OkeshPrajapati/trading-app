// import React from "react";

// const Universe = () => {
//   return (
//     <div className="container px-3 px-md-5 mt-5">
//       {/* HEADER */}
//       <div className="row text-center mb-4">
//         <div className="col-12">
//           <h1>The Zerodha Universe</h1>
//           <p className="text-muted">
//             Extend your trading and investment experience even further with our
//             partner platforms
//           </p>
//         </div>
//       </div>

//       {/* GRID */}
//       <div className="row text-center">
//         {[1, 2, 3, 4, 5, 6].map((_, i) => (
//           <div key={i} className="col-6 col-md-4 p-3 mt-4">
//             <img
//               src="media/images/smallcaseLogo.png"
//               className="img-fluid mb-2"
//               alt="Partner"
//               style={{ maxHeight: "50px" }}
//             />
//             <p className="text-muted small">
//               Thematic investment platform
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* CTA */}
//       <div className="text-center mt-4">
//         <button className="btn btn-primary btn-lg px-4">
//           Signup Now
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Universe;


import React from "react";

const partners = [
  {
    img: "media/images/zerodhaFundhouse.png",
    text: "Thematic investment platform",
  },
  {
    img: "media/images/streakLogo.png",
    text: "Algo & strategy platform",
  },
  {
    img: "media/images/sensibullLogo.svg",
    text: "Options trading platform",
  },
  {
    img: "media/images/smallcaseLogo.png",
    text: "Asset management",
  },
  {
    img: "media/images/goldenpiLogo.png",
    text: "Bonds trading platform",
  },
  {
    img: "media/images/dittoLogo.png",
    text: "Insurance advisory",
  },
];

const Universe = () => {
  return (
    <div className="container px-3 px-md-5 mt-5">
      {/* HEADER */}
      <div className="row text-center mb-4">
        <div className="col-12">
          <h1>The Zerodha Universe</h1>
          <p className="text-muted">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="row text-center">
        {partners.map((item, i) => (
          <div key={i} className="col-6 col-md-4 p-3 mt-4">
            <img
              src={item.img}
              className="img-fluid mb-2"
              alt={item.text}
              style={{ maxHeight: "50px" }}
            />
            <p className="text-muted small">{item.text}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-4">
        <button className="btn btn-primary btn-lg px-4">
          Signup Now
        </button>
      </div>
    </div>
  );
};

export default Universe;
