// src/pages/Home.jsx
import React from "react";
import "../assets/HomeStyle.css";
import { Carousel } from "react-bootstrap";

const Home = () => {
  return (
    <>
      {/* Hero / Banner Section */}
      <section id="home" className="section home-section">
        <Carousel fade>
          <Carousel.Item>
            <div className="video-slide-container">
              <video autoPlay muted loop playsInline>
                <source src="/Videos/StoreVideo1.mp4" type="video/mp4" />
              </video>
              <div className="carousel-caption d-none d-md-block">
                <h2 className="fw-bold">Discover & Rate Stores</h2>
                <p>Share your experience and help others choose better.</p>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="video-slide-container">
              <video autoPlay muted loop playsInline>
                <source src="/Videos/StoreVideo2.mp4" type="video/mp4" />
              </video>
              <div className="carousel-caption d-none d-md-block">
                <h2 className="fw-bold">Store Owner Dashboards</h2>
                <p>Track your ratings and customer feedback in real time.</p>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      {/* Features Section */}
      <section id="features" className="section py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">Platform Features</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 shadow rounded-3 bg-white h-100">
                <i className="bi bi-shop display-5 text-primary"></i>
                <h5 className="mt-3">Browse Stores</h5>
                <p>Find stores by name or address and explore their ratings.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow rounded-3 bg-white h-100">
                <i className="bi bi-star-fill display-5 text-warning"></i>
                <h5 className="mt-3">Rate & Review</h5>
                <p>Submit or update your rating (1–5) for any registered store.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow rounded-3 bg-white h-100">
                <i className="bi bi-speedometer2 display-5 text-success"></i>
                <h5 className="mt-3">Role Dashboards</h5>
                <p>Admins, Users, and Store Owners each have a customized dashboard.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Contact Us</h2>
          <div className="row align-items-center">
            {/* Left Column - Image */}
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="/Images/ContactStore.jpg"
                alt="Contact Us"
                className="img-fluid rounded-4 shadow"
              />
            </div>

            {/* Right Column - Contact Form */}
            <div className="col-md-6">
              <form className="text-start">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    id="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Your Email</label>
                  <input
                    type="email"
                    className="form-control rounded-3"
                    id="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    className="form-control rounded-3"
                    id="message"
                    rows="5"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>
                <div className="text-end">
                  <button type="submit" className="btn btn-primary rounded-3 px-4">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
