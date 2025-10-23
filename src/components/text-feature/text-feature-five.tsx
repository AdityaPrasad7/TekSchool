import { useState } from "react";
import VideoPopup from "../common/video-popup";

const TextFeatureFive = () => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  return (
    <>
      <div className="text-feature-five position-relative lg-mt-80 pb-50">
        <div className="container">
          <div className="title-one mb-20">
            <h2>AI TekSchool</h2>
            <p className="text-lg pt-5 lg-pt-10">
              All about our AI TekSchool program.
            </p>
          </div>  
          <div className="bg-wrapper">
            <div className="row">
              <div className="col-lg-6 ms-auto d-flex flex-column order-lg-last">
                <div className="text-wrapper pt-50 pb-60 lg-pb-40 ps-3 ps-xxl-5 pe-3 pe-xxl-5">
                  <div className="title-one">
                    <h2 className="text-dark" style={{fontSize:"40px"}}>
                      Master AI & Machine Learning
                    </h2>
                  </div>
                  <p className="text-lg text-dark mt-25 mb-35 lg-mb-30">
                    Unlock the power of Artificial Intelligence with AI TekSchool. Learn machine learning, deep learning, and AI-driven application development.
                  </p>
                  <ul className="style-none">
                    <li>Understand AI fundamentals & neural networks</li>
                    <li>Work with Python, TensorFlow, and OpenAI tools</li>
                    <li>Build real-world AI projects & automation systems</li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 d-flex order-lg-first">
                <div className="media-wrapper w-100 d-flex align-items-center justify-content-center position-relative">
                  {/* <a
                    className="fancybox rounded-circle video-icon tran3s text-center d-flex align-items-center justify-content-center cursor-pointer"
                    onClick={() => setIsVideoOpen(true)}
                  >
                    <img src="/assets/images/icon/icon_29.svg" alt="icon" className="lazy-img" />
                  </a> */}
                  {/* <img
                    src="/assets/images/assets/screen_07.svg"
                    alt="AI screen"
                    className="lazy-img shapes screen_01"
                  /> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* video modal start */}
      <VideoPopup
        isVideoOpen={isVideoOpen}
        setIsVideoOpen={setIsVideoOpen}
        videoId={"lLtktmvjFuI"}
      />
      {/* video modal end */}
    </>
  );
};

export default TextFeatureFive;
