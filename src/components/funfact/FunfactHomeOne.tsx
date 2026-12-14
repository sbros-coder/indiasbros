
import React from 'react';
import Count from '../common/count';

const FunfactHomeOne = ({style_2} : any) => {
  return (
    <>
      <div className={`it-funfact__area ${style_2 ? 'funfact-inner pt-120 pb-120' : ''}`}>

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-10 mb-50">

              <div className="it-funfact__section-title text-center">

                <span className="it-section-subtitle">
                  OUR PROVEN RESULTS
                </span>

                <h4 className="it-section-title">
                  Delivering Technology Solutions <br />
                  That Matter
                </h4>

                <p
                  style={{
                    color: '#000000',
                    fontSize: '17px',
                    lineHeight: '1.7',
                    maxWidth: '850px',
                    margin: '15px auto 0',
                  }}
                >
                  Our achievements reflect our commitment to providing
                  practical IT and digital solutions. We continue to work
                  with businesses across different industries to support
                  their technology and digital requirements.
                </p>

              </div>

            </div>
          </div>
        </div>

        <div className="it-funfact__wrap">
          <div className="it-funfact__bg fix theme-bg-2 p-relative">

            <div className="it-funfact__shape d-none d-xl-block">
              <img src="assets/img/funfact/funfact-shape-1.png" alt="rk-theme" />
            </div>

            <div className="container-fluid">
              <div className="row">

                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-30">
                  <div className="it-funfact__item d-flex align-items-center justify-content-xl-center">

                    <div className="it-funfact__icon">
                      <span><i className="flaticon-management"></i></span>
                    </div>

                    <div className="it-funfact__text">
                      <h4 className="it-funfact__title-sm">
                        <i data-purecounter-duration="1"
                          data-purecounter-end="250" className="purecounter">
                          <Count number={50} />
                        </i>
                      </h4>
                      <span>Project Completed</span>
                    </div>

                  </div>
                </div>

                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-30">
                  <div className="it-funfact__item d-flex align-items-center justify-content-xl-center">

                    <div className="it-funfact__icon">
                      <span><i className="flaticon-support"></i></span>
                    </div>

                    <div className="it-funfact__text">
                      <h4 className="it-funfact__title-sm">
                        <i data-purecounter-duration="1"
                          data-purecounter-end="100" className="purecounter">
                          <Count number={15} />
                        </i>
                      </h4>
                      <span>IT Specialist</span>
                    </div>

                  </div>
                </div>

                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-30">
                  <div className="it-funfact__item d-flex align-items-center justify-content-xl-center">

                    <div className="it-funfact__icon">
                      <span><i className="flaticon-rating"></i></span>
                    </div>

                    <div className="it-funfact__text">
                      <h4 className="it-funfact__title-sm">
                        <i data-purecounter-duration="1"
                          data-purecounter-end="300" className="purecounter">
                          <Count number={37} />
                        </i>
                      </h4>
                      <span>Happy Clients</span>
                    </div>

                  </div>
                </div>

                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-30">
                  <div className="it-funfact__item d-flex align-items-center justify-content-xl-center">

                    <div className="it-funfact__icon">
                      <span><i className="flaticon-solution"></i></span>
                    </div>

                    <div className="it-funfact__text">
                      <h4 className="it-funfact__title-sm">
                        <i data-purecounter-duration="1"
                          data-purecounter-end="250" className="purecounter">
                          <Count number={2} />
                        </i>
                      </h4>
                      <span>Branch</span>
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

export default FunfactHomeOne;
