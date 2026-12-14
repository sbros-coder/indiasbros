
import React from 'react';

const BusinessHomeOne = () => {
  return (
    <>
      <div className="it-business__area it-business__space">

        <div
          className="it-business__bg"
          style={{
            backgroundImage: 'url(/assets/images/image6.png)',
          }}
        >

          <div className="container">

            <div className="row align-items-center">

              {/* LEFT CONTENT */}

              <div className="col-xl-6 col-lg-5">

                <div className="it-business__section-title">

                  <span className="it-section-yellow-subtitle text-white">
                    OUR BUSINESS PATH
                  </span>

                  <h4 className="it-section-title text-white">
                    Smart Technology Solutions for
                    <br />
                    Businesses in Nagercoil
                  </h4>

                  <p
                    className="text-white"
                    style={{
                      fontSize: '18px',
                      lineHeight: '1.7',
                      marginTop: '20px',
                    }}
                  >
                    We believe technology should make business operations
                    easier, faster and more efficient. At SBros Tech, we focus
                    on understanding your needs and delivering solutions
                    that support your business goals.
                  </p>

                </div>

              </div>

              {/* RIGHT SIDE CARDS */}

              <div className="col-xl-6 col-lg-7">

                <div
                  className="it-business__item-box d-flex align-items-center justify-content-between"
                  style={{
                    gap: '20px',
                  }}
                >

                  {/* CARD 01 - EXPERTISE */}

                  <div
                    className="it-business__item"
                    style={{
                      width: '250px',
                      height: '360px',
                      minHeight: '360px',
                      flex: '0 0 250px',
                      boxSizing: 'border-box',
                    }}
                  >

                    <div className="it-business__icon">
                      <span>
                        <i className="flaticon-badge"></i>
                      </span>
                    </div>

                    <div className="it-business__text">

                      <h5 className="it-business__title">
                        Expertise
                      </h5>

                      <span>
                        We combine technical knowledge and creative
                        capabilities to develop solutions that address
                        real business needs.
                      </span>

                    </div>

                  </div>

                  {/* CARD 02 - RELIABILITY */}

                  <div
                    className="it-business__item"
                    style={{
                      width: '250px',
                      height: '360px',
                      minHeight: '360px',
                      flex: '0 0 250px',
                      boxSizing: 'border-box',
                    }}
                  >

                    <div className="it-business__icon">
                      <span>
                        <i className="flaticon-bar-chart"></i>
                      </span>
                    </div>

                    <div className="it-business__text">

                      <h5 className="it-business__title">
                        Reliability
                      </h5>

                      <span>
                        We focus on dependable technology solutions
                        that support business operations and digital
                        activities.
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default BusinessHomeOne;
 