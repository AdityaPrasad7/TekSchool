import { useState } from "react";
// internal
import { IProject } from "../../types/project-d-t";
import VideoPopup from "../common/video-popup";
import {project_data} from "../../data/project-data";

import hourglass from "../../../public/assets/img/coursesflow/hourglass.png";
import schedule from "../../../public/assets/img/coursesflow/schedule.png";
import lesson from "../../../public/assets/img/coursesflow/lesson.png";
import LoginModal from "../common/login-modal";
import CustomButton from "../fancy-banner/custom-button";


function FaqProjectItem({ item }: { item: IProject }) {
  // const isMobile = window.innerWidth <= 768; // Adjust breakpoint as needed
  const [isVideoOpen, setIsVideoOpen] = useState <boolean> (false);
  return (
    <>
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className={`accordion-button ${item.isShow ? "" : "collapsed"}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#collapse-${item.id}`}
            aria-expanded={item.isShow ? "true" : "false"}
            aria-controls={`collapse-${item.id}`}
          >
            {item.title}
          </button>
        </h2>
        <div
          id={`collapse-${item.id}`}
          className={`accordion-collapse collapse ${item.isShow ? "show" : ""}`}
          data-bs-parent={`#${item.parent}`}
        >
          <div className="accordion-body">
            <div className="row">
              <div className="col-lg-6">
                <h6>{item.body_title}</h6>
                <div className="icon-grid">
                  {item.body_icons.map((icon, i) => (
                    <div key={i} className="icon-box">
                      <img src={icon} alt={`icon-${i}`} />
                    </div>
                  ))}
                </div>
                <div className="info-item" style={{alignItems:"center",display:"flex",textAlign:"center"}}>
                <img src={lesson} className="icon-small" />
                <h6 style={{textAlign:"center",margin:0}}>{item.body_subtitle}</h6>
                </div>
                <ul className="style-none pt-20 pb-30">
                  {item.body_lists.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
            <div className="section-content">
                <div className="info-item">
                    <img src={hourglass} className="icon-small" />
                    <span className="info-label">Duration:</span>
                    <span className="info-value">
                        {item.body_duration}
                    </span>
                </div>
                <div className="info-item">
                <img src={schedule} className="icon-small" />
                <span className="info-label">Schedule:</span>
                <span className="info-value">
                    {item.body_timing}
                </span>
            </div>
            </div>
              </div>
              <div className="col-lg-6 d-flex">
                <div
                  className="media-wrapper ms-auto me-auto w-100 d-flex align-items-center justify-content-center position-relative"
                  style={{ backgroundImage: `url(${item.bg_img})` }}
                >
                </div>
              </div>
              
            </div>
            {item.id === 3 ? (
              <section className="buy-plan-section" style={{marginTop:"5vh"}}>
                <CustomButton/>
              </section>
            ) : ""}
          </div>
        </div>
      </div>

      {/* video modal start */}
      <VideoPopup
        isVideoOpen={isVideoOpen}
        setIsVideoOpen={setIsVideoOpen}
        videoId={item.video_id}
      />
      {/* video modal end */}

            <LoginModal/>

    </>
  );
}

const WebKodrContent = () => {
  const project_items = project_data.filter((p) => p.page === "home");
  return (
    <>
      <div className="faq-section-two position-relative mt-8  0 lg-mt-100 pb-150 lg-pb-80">
        <div className="container">
          <div className="position-relative">

            <div className="row">
              <div className="col-12">
                <div
                  className="accordion accordion-style-two mt-15"
                  id="accordionOne"
                >
                  {project_items.map((p, i) => (
                    <FaqProjectItem key={i} item={p} />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_01"
        />
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_02"
        />
      </div>
    </>
  );
};

export default WebKodrContent;
