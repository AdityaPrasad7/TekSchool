const FancyBannerSeven = () => {
  return (
    <div className="fancy-banner-seven box-layout pt-100 lg-pt-80">
          <div className="title-one mb-20">
            <h2>Web TekSchool</h2>
            <p className="text-lg pt-5 lg-pt-10">
              All about our Web TekSchool program.
            </p>
          </div>  
      <div className="bg-wrapper border-40 position-relative z-1 overflow-hidden pt-130 lg-pt-80 pb-130 lg-pb-80">
        <div className="overlay" style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 50, 0.6)",
          zIndex: 1
        }}></div>
        
        <div className="container position-relative z-2">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-white mb-4" style={{fontSize:"1.5rem",fontWeight:"bold"}}>
                Web TekSchool is TekSchool's comprehensive Full-Stack Web Development program designed to equip students with the skills needed to build dynamic and responsive web applications.
              </p>
            </div>
            <div className="col-xl-5 col-md-6 ms-auto">
              <ul className="style-none sm-mt-60 text-white">
                <div className="d-flex">
                  <div>
                    <li>⚛️ React.js</li>
                    <li>🚀 Next.js</li>
                    <li>⚡ Express.js</li>
                    <li>🌿 Node.js</li>
                    <li>🍃 MongoDB</li>
                  </div>
                  <div className="ms-5">
                    <li>🛡️ JWT</li>
                    <li>📡 Socket.io</li>
                    <li>🦄 Tailwind CSS</li>
                    <li>📮 Postman</li>
                  </div>
                </div>
              </ul>
            </div>
          </div>
        </div>
        <img src="/assets/images/icon/icon_09.svg" alt="icon" className="lazy-img shapes shape_01" />
      </div>
    </div>
  );
};

export default FancyBannerSeven;
