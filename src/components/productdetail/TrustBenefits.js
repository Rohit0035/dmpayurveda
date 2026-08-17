"use client";

import { FaLeaf, FaShieldHeart, FaTruckFast, FaFlask } from "react-icons/fa6";

const TrustBenefits = () => {
  const items = [
    {
      icon: <FaFlask size='24' />,
      title: "Potent Plant",
      subtitle: "Extracts",
    },
    {
      icon: <FaLeaf size='24' />,
      title: "Natural",
      subtitle: "Wellness",
    },
    {
      icon: <FaTruckFast size='24' />,
      title: "Fast",
      subtitle: "Delivery",
    },
    {
      icon: <FaShieldHeart size='24' />,
      title: "Secure",
      subtitle: "Payments",
    },
  ];

  return (
    <section className="bg-white border-top border-bottom py-4 py-lg-5">
      <div className="container">
        <div className="row align-items-center g-0">
          {items.map((item, index) => (
            <div
              className="col-6 col-lg-3"
              key={item.title}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="d-flex align-items-center justify-content-center gap-3 px-3 py-3">
                <div
                  className="rounded-4 d-flex align-items-center justify-content-center flex-shrink-0 bg-st text-st"
                  style={{
                    width: "72px",
                    height: "72px",
                  }}
                >
                  {item.icon}
                </div>

                <div>
                  <h3 className="h5 fw-bold mb-1">{item.title}</h3>

                  <p className="text-secondary mb-0">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {index < items.length - 1 && (
                <div className="d-none d-lg-block border-end" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBenefits;