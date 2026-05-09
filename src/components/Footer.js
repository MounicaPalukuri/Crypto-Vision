import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <>
      <section id="cntct">
        <h3 className="copy">Connect With me</h3>
        <div className="wrapper">
          <div className="button">
            <div className="icon">
              <a
                title="Click it!!"
                href="https://github.com/MounicaPalukuri"
                target="_blank"
                className="insta"
              >
                <i className="fab fa-github"></i>
              </a>
            </div>
            <span>Github</span>
          </div>
          <div className="button">
            <div className="icon">
              <a
                title="Click it!!"
                href="https://instagram.com/mouni.ca11"
                target="_blank"
                className="insta"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
            <span>Instagram</span>
          </div>
          <div className="button">
            <div className="icon">
              <a
                title="Click it!!"
                href="https://www.facebook.com/"
                target="_blank"
                className="fb"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
            <span>Facebook</span>
          </div>
          <div className="button">
            <div className="icon">
              <a
                title="Click it!!"
                href="https://x.com"
                target="_blank"
                className="tw"
              >
                <i className="fab fa-twitter"></i>
              </a>
            </div>
            <span>Twitter</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
