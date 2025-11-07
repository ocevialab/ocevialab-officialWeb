import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useDynamicBackground } from '../hooks/useDynamicBackground';
import { useWOW } from '../hooks/useWOW';
import { useRating } from '../hooks/useRating';

const Home = () => {
  const heroSliderRef = useRef<Slider>(null);
  const testimonialSliderRef = useRef<Slider>(null);
  const testimonialNavRef = useRef<Slider>(null);

  useDynamicBackground();
  useWOW();
  useRating();

  const heroSettings = {
    autoplay: true,
    fade: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
  };

  const testimonialSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    asNavFor: testimonialNavRef.current || undefined,
  };

  const testimonialNavSettings = {
    slidesToShow: 2,
    slidesToScroll: 1,
    asNavFor: testimonialSliderRef.current || undefined,
    dots: true,
    centerMode: true,
    focusOnSelect: true,
    variableWidth: true,
  };

  const scrollToService = () => {
    const element = document.getElementById('service');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="cs-hero cs-style1 cs-type1 text-center" id="home">
        <div className="cs-slider cs-style1">
          <Slider ref={heroSliderRef} {...heroSettings}>
            <div className="cs-slide">
              <div className="cs-hero_slide cs-fixed_bg cs-bg" data-src="/assets/img/hero_bg_2.jpeg"></div>
            </div>
            <div className="cs-slide">
              <div className="cs-hero_slide cs-fixed_bg cs-bg" data-src="/assets/img/hero_bg_3.jpeg"></div>
            </div>
          </Slider>
        </div>

        <div className="container">
          <div className="cs-hero_text">
            <h1 className="cs-hero_title wow fadeInRight" data-wow-duration="0.8s" data-wow-delay="0.2s">
              We Build Brands That Click.<br />
              <span className="cs-accent_color">Ocevia Lab</span>
            </h1>
            <div className="cs-hero_info justify-content-center">
              <div className="cs-hero_subtitle">
                {' '}
                is a Boutique Digital Studio and Specialized Tech Partner empowering businesses to grow through beautiful
                design, smart technology, and measurable results.
              </div>
            </div>
            <div className="cs-btn-cover">
              <div className="cs-cts-btn">Let's Build Your Software Solutions</div>
            </div>
          </div>
        </div>
        <div className="cs-hero_social_wrap cs-primary_font cs-primary_color">
          <div className="cs-hero_social_title">Follow Us</div>
          <ul className="cs-hero_social_links">
            <li>
              <a href="https://web.facebook.com/profile.php?id=61576749723546" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/ocevialab/" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div className="cs-hero_social_wrap cs-left_side cs-primary_font cs-primary_color">
          <ul className="cs-hero_social_links">
            <li>
              <a href="mailto:ocevialab@gmail.com">ocevialab@gmail.com</a>
            </li>
            <li>
              <a href="tel:+61423314733">+61 42 331 4733</a>
            </li>
            <li>
              <a href="tel:+94771320533">+94 77 132 0533</a>
            </li>
          </ul>
        </div>
        <a href="#service" className="cs-down_btn" onClick={(e) => { e.preventDefault(); scrollToService(); }}></a>
      </div>

      {/* Service Section */}
      <section id="service">
        <div className="cs-height_150 cs-height_lg_80"></div>
        <div className="container">
          <div className="cs-section_heading cs-style1 text-center">
            <h3 className="cs-section_subtitle">Services</h3>
            <h2 className="cs-section_title wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
              What we provide
            </h2>
          </div>
        </div>
        <div className="cs-height_65 cs-height_lg_45"></div>
        <div className="cs-moving_text_wrap cs-type1 cs-bold cs-primary_font">
          <div className="cs-moving_text_in">
            <div className="cs-moving_text">
              <Link to="/service">Web Design & Development</Link>-<Link to="/service">UI/UX Design</Link>-
              <Link to="/service">IT & Digital Solutions</Link>
            </div>
            <div className="cs-moving_text">
              <Link to="/service">Web Design & Development</Link>-<Link to="/service">UI/UX Design</Link>-
              <Link to="/service">IT & Digital Solutions</Link>
            </div>
          </div>
        </div>
        <div className="cs-height_30 cs-height_lg_10"></div>
        <div className="cs-moving_text_wrap cs-type1 cs-bold cs-primary_font">
          <div className="cs-moving_text_in">
            <div className="cs-moving_text cs-reverse_animation">
              <Link to="/service">SEO</Link>-<Link to="/service">Digital Marketing</Link>-
              <Link to="/service">Branding & Identity</Link>-
            </div>
            <div className="cs-moving_text cs-reverse_animation">
              <Link to="/service">SEO</Link>-<Link to="/service">Digital Marketing</Link>-
              <Link to="/service">Branding & Identity</Link>-
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="cs-shape_wrap_4 cs-parallax">
        <div className="cs-shape_4 cs-to_up"></div>
        <div className="cs-shape_4 cs-to_right"></div>
        <div className="cs-height_150 cs-height_lg_80"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-xl-4">
              <div className="cs-section_heading cs-style1">
                <h3 className="cs-section_subtitle">Why Choose Us</h3>
                <h2 className="cs-section_title">Best digital agency ever</h2>
                <div className="cs-height_45 cs-height_lg_20"></div>
                <Link to="/about" className="cs-text_btn wow fadeInLeft" data-wow-duration="0.8s" data-wow-delay="0.2s">
                  <span>Learn More</span>
                  <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </Link>
              </div>
              <div className="cs-height_45 cs-height_lg_45"></div>
            </div>

            <div className="col-lg-7 offset-xl-1">
              <div className="cs-text_content">
                <p>We know what businesses really need — a digital partner who listens, understands, and delivers.</p>
                <p style={{ marginTop: '20px' }}>Here's why clients trust us:</p>

                <ul className="cs-icon_list" style={{ listStyle: 'none', paddingLeft: 0, marginTop: '20px' }}>
                  <li style={{ marginBottom: '15px' }}>🧠 Boutique Expertise: Personal attention, tailored solutions.</li>
                  <li style={{ marginBottom: '15px' }}>⚡ Agile Execution: We move fast — from idea to live product.</li>
                  <li style={{ marginBottom: '15px' }}>
                    🌏 Global Perspective: Bridging creativity and professionalism between Melbourne & Colombo.
                  </li>
                  <li style={{ marginBottom: '15px' }}>
                    🤝 Long-Term Partnerships: We grow with our clients, not just deliver projects.
                  </li>
                  <li style={{ marginBottom: '15px' }}>
                    💡 Transparent Process: You'll always know what we're doing and why.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="cs-height_125 cs-height_lg_70"></div>
      </section>

      {/* Latest Projects Section */}
      <section>
        <div className="container">
          <div className="cs-section_heading cs-style1 text-center">
            <h3 className="cs-section_subtitle">Latest Projects</h3>
            <h2 className="cs-section_title wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
              Portfolio to explore
            </h2>
          </div>
        </div>
        <div className="cs-height_90 cs-height_lg_45"></div>
        <div className="container">
          <div className="cs-isotop cs-style1 cs-isotop_col_3 cs-has_gutter_24">
            <div className="cs-grid_sizer"></div>
            <div className="cs-isotop_item cs-w66 mobile_apps">
              <Link to="/portfolio/nimal-safaris" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg d-block d-lg-none" data-src="/assets/img/project1-mobile.jpg"></div>
                <div className="cs-portfolio_bg cs-bg d-none d-lg-block" data-src="/assets/img/project1-desktop.jpg"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">Nimal Safari</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
            <div className="cs-isotop_item ui_ux_design">
              <Link to="/portfolio/real-soul" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg d-block d-lg-none" data-src="/assets/img/project2-mobile.jpg"></div>
                <div className="cs-portfolio_bg cs-bg d-none d-lg-block" data-src="/assets/img/project2-desktop.jpg"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">Realsoul Photography</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
            <div className="cs-isotop_item web_design">
              <Link to="/portfolio/safebus" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg d-block d-lg-none" data-src="/assets/img/project3-desktop.jpg"></div>
                <div className="cs-portfolio_bg cs-bg d-none d-lg-block" data-src="/assets/img/project3-desktop.jpg"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">SafeBus</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
            <div className="cs-isotop_item cs-w66 logo_design">
              <Link to="/portfolio/tracksafe365" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg d-block d-lg-none" data-src="/assets/img/project4-mobile.png"></div>
                <div className="cs-portfolio_bg cs-bg d-none d-lg-block" data-src="/assets/img/project4-desktop.jpg"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">TRACKSAFE365</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
            <div className="cs-isotop_item cs-w66 mobile_apps">
              <Link to="/portfolio/beemart" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg d-block d-lg-none" data-src="/assets/img/project5-mobile.png"></div>
                <div className="cs-portfolio_bg cs-bg d-none d-lg-block" data-src="/assets/img/project5-desktop.png"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">Bee Mart</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
            <div className="cs-isotop_item ui_ux_design">
              <Link to="/portfolio/details" className="cs-portfolio cs-style1 cs-type1">
                <div className="cs-portfolio_hover"></div>
                <div className="cs-portfolio_bg cs-bg" data-src="/assets/img/portfolio_16.jpeg"></div>
                <div className="cs-portfolio_info">
                  <div className="cs-portfolio_info_bg cs-accent_bg"></div>
                  <h2 className="cs-portfolio_title">Colorful Art Work</h2>
                  <div className="cs-portfolio_subtitle">See Details</div>
                </div>
              </Link>
            </div>
          </div>
          <div className="cs-height_90 cs-height_lg_40"></div>
          <div className="text-center">
            <Link to="/portfolio" className="cs-text_btn">
              <span>See More</span>
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z"
                  fill="currentColor"
                ></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <div className="cs-height_150 cs-height_lg_80"></div>

      {/* Testimonial Section */}
      <section className="cs-gradient_bg_1 cs-shape_wrap_3 cs-parallax">
        <div className="cs-shape_3 cs-to_up">
          <svg width="162" height="181" viewBox="0 0 162 181" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M156.833 178.434C156.833 177.053 157.954 175.932 159.335 175.932C160.716 175.932 161.837 177.053 161.837 178.434C161.837 179.814 160.716 180.935 159.335 180.935C157.954 180.935 156.833 179.814 156.833 178.434Z"
              fill="#43ceec"
            />
            {/* More paths... */}
          </svg>
        </div>
        <div className="cs-height_130 cs-height_lg_80"></div>
        <div className="container">
          <div className="cs-testimonial_slider">
            <div className="cs-testimonial_slider_left">
              <Slider ref={testimonialNavRef} {...testimonialNavSettings}>
                <div className="slider-for_item item-nav">
                  <div className="slider-nav_item">
                    <div className="cs-rotate_img">
                      <div className="cs-rotate_img_in">
                        <img src="/assets/img/testimonial_1.jpg" alt="Nav Image" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="slider-for_item item-nav">
                  <div className="slider-nav_item">
                    <div className="cs-rotate_img">
                      <div className="cs-rotate_img_in">
                        <img src="/assets/img/testimonial_2.png" alt="Nav Image" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="slider-for_item item-nav">
                  <div className="slider-nav_item">
                    <div className="cs-rotate_img">
                      <div className="cs-rotate_img_in">
                        <img src="/assets/img/testimonial_3.png" alt="Nav Image" />
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
            <div className="cs-testimonial_slider_right">
              <Slider ref={testimonialSliderRef} {...testimonialSettings}>
                <div className="slider-for_item">
                  <div className="cs-testimonial cs-style1">
                    <div className="cs-testimonial_quote">
                      <svg width="42" height="38" viewBox="0 0 42 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M37.928 18.9982H31.4175V13.7899C31.4175 10.9172 33.7532 8.58154 36.6259 8.58154H37.2769C38.3593 8.58154 39.23 7.71077 39.23 6.62842V2.72217C39.23 1.63981 38.3593 0.769043 37.2769 0.769043H36.6259C29.4319 0.769043 23.605 6.59587 23.605 13.7899V33.3211C23.605 35.4777 25.3547 37.2274 27.5113 37.2274H37.928C40.0845 37.2274 41.8342 35.4777 41.8342 33.3211V22.9045C41.8342 20.7479 40.0845 18.9982 37.928 18.9982ZM14.4905 18.9982H7.98004V13.7899C7.98004 10.9172 10.3157 8.58154 13.1884 8.58154H13.8394C14.9218 8.58154 15.7925 7.71077 15.7925 6.62842V2.72217C15.7925 1.63981 14.9218 0.769043 13.8394 0.769043H13.1884C5.99436 0.769043 0.167542 6.59587 0.167542 13.7899V33.3211C0.167542 35.4777 1.91722 37.2274 4.07379 37.2274H14.4905C16.647 37.2274 18.3967 35.4777 18.3967 33.3211V22.9045C18.3967 20.7479 16.647 18.9982 14.4905 18.9982Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                    <div className="cs-testimonial_text">
                      We tasked Ocevia Lab with improving our business by developing an attractive and user-friendly website.
                      They took the time to understand our goals and our audience. The final product is a beautiful, custom
                      site that our customers find very easy to navigate. Our audience engagement has grown significantly,
                      and we're seeing a direct, positive impact on our business.
                    </div>
                    <div className="cs-rating" data-rating="4">
                      <div className="cs-rating_bg" data-src="/assets/img/rating.svg"></div>
                      <div className="cs-rating_percentage" data-src="/assets/img/rating.svg"></div>
                    </div>
                    <h2 className="cs-testimonial_avatar_name">Methma Rashen</h2>
                    <div className="cs-testimonial_avatar_designation text-uppercase">CEO AT NIMAL SAFARI</div>
                  </div>
                </div>
                <div className="slider-for_item">
                  <div className="cs-testimonial cs-style1">
                    <div className="cs-testimonial_quote">
                      <svg width="42" height="38" viewBox="0 0 42 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M37.928 18.9982H31.4175V13.7899C31.4175 10.9172 33.7532 8.58154 36.6259 8.58154H37.2769C38.3593 8.58154 39.23 7.71077 39.23 6.62842V2.72217C39.23 1.63981 38.3593 0.769043 37.2769 0.769043H36.6259C29.4319 0.769043 23.605 6.59587 23.605 13.7899V33.3211C23.605 35.4777 25.3547 37.2274 27.5113 37.2274H37.928C40.0845 37.2274 41.8342 35.4777 41.8342 33.3211V22.9045C41.8342 20.7479 40.0845 18.9982 37.928 18.9982ZM14.4905 18.9982H7.98004V13.7899C7.98004 10.9172 10.3157 8.58154 13.1884 8.58154H13.8394C14.9218 8.58154 15.7925 7.71077 15.7925 6.62842V2.72217C15.7925 1.63981 14.9218 0.769043 13.8394 0.769043H13.1884C5.99436 0.769043 0.167542 6.59587 0.167542 13.7899V33.3211C0.167542 35.4777 1.91722 37.2274 4.07379 37.2274H14.4905C16.647 37.2274 18.3967 35.4777 18.3967 33.3211V22.9045C18.3967 20.7479 16.647 18.9982 14.4905 18.9982Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                    <div className="cs-testimonial_text">
                      Working with Ocevia Lab to build TRACKSAFE365 was a seamless experience. They took my complex idea for
                      a physiotherapy app and transformed it into a high-quality, professional, and user-friendly product. Their
                      team didn't just build what I asked for—they understood the vision behind it and delivered perfectly
                    </div>
                    <div className="cs-rating" data-rating="4">
                      <div className="cs-rating_bg" data-src="/assets/img/rating.svg"></div>
                      <div className="cs-rating_percentage" data-src="/assets/img/rating.svg"></div>
                    </div>
                    <h2 className="cs-testimonial_avatar_name">Kalani</h2>
                    <div className="cs-testimonial_avatar_designation text-uppercase">OWNER OF TRACKSAFE365</div>
                  </div>
                </div>
                <div className="slider-for_item">
                  <div className="cs-testimonial cs-style1">
                    <div className="cs-testimonial_quote">
                      <svg width="42" height="38" viewBox="0 0 42 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M37.928 18.9982H31.4175V13.7899C31.4175 10.9172 33.7532 8.58154 36.6259 8.58154H37.2769C38.3593 8.58154 39.23 7.71077 39.23 6.62842V2.72217C39.23 1.63981 38.3593 0.769043 37.2769 0.769043H36.6259C29.4319 0.769043 23.605 6.59587 23.605 13.7899V33.3211C23.605 35.4777 25.3547 37.2274 27.5113 37.2274H37.928C40.0845 37.2274 41.8342 35.4777 41.8342 33.3211V22.9045C41.8342 20.7479 40.0845 18.9982 37.928 18.9982ZM14.4905 18.9982H7.98004V13.7899C7.98004 10.9172 10.3157 8.58154 13.1884 8.58154H13.8394C14.9218 8.58154 15.7925 7.71077 15.7925 6.62842V2.72217C15.7925 1.63981 14.9218 0.769043 13.8394 0.769043H13.1884C5.99436 0.769043 0.167542 6.59587 0.167542 13.7899V33.3211C0.167542 35.4777 1.91722 37.2274 4.07379 37.2274H14.4905C16.647 37.2274 18.3967 35.4777 18.3967 33.3211V22.9045C18.3967 20.7479 16.647 18.9982 14.4905 18.9982Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                    <div className="cs-testimonial_text">
                      I wish I would have thought of it first. Creative agency is the most tech valuable business resource we
                      have ever purchased. Dude your stuff is the bomb! eaque ipsa quae ab illo inventore veritatis et quasi
                      architecto beatae vitae dicta sunt to the explicabo.
                    </div>
                    <div className="cs-rating" data-rating="4">
                      <div className="cs-rating_bg" data-src="/assets/img/rating.svg"></div>
                      <div className="cs-rating_percentage" data-src="/assets/img/rating.svg"></div>
                    </div>
                    <h2 className="cs-testimonial_avatar_name">Ahon Monsery</h2>
                    <div className="cs-testimonial_avatar_designation text-uppercase">CEO AT TECH</div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
        <div className="cs-height_130 cs-height_lg_80"></div>
      </section>

      {/* Blog Section */}
      <section className="cs-shape_wrap_4 cs-parallax">
        <div className="cs-shape_4 cs-to_up"></div>
        <div className="cs-shape_4 cs-to_right"></div>
        <div className="cs-height_150 cs-height_lg_80"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-xl-4">
              <div className="cs-section_heading cs-style1">
                <h3 className="cs-section_subtitle">Our Blog</h3>
                <h2 className="cs-section_title">Explore recent publication</h2>
                <div className="cs-height_45 cs-height_lg_20"></div>
                <Link to="/blog" className="cs-text_btn wow fadeInLeft" data-wow-duration="0.8s" data-wow-delay="0.2s">
                  <span>View More Blog</span>
                  <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M25.5303 6.53033C25.8232 6.23744 25.8232 5.76256 25.5303 5.46967L20.7574 0.696699C20.4645 0.403806 19.9896 0.403806 19.6967 0.696699C19.4038 0.989593 19.4038 1.46447 19.6967 1.75736L23.9393 6L19.6967 10.2426C19.4038 10.5355 19.4038 11.0104 19.6967 11.3033C19.9896 11.5962 20.4645 11.5962 20.7574 11.3033L25.5303 6.53033ZM0 6.75H25V5.25H0V6.75Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </Link>
              </div>
              <div className="cs-height_0 cs-height_lg_45"></div>
            </div>
            <div className="col-lg-7 offset-xl-1">
              <ul className="cs-post_3_list cs-mp0">
                <li>
                  <div className="cs-post cs-style3">
                    <div className="cs-post_left">
                      <div className="cs-posted_by">
                        <span className="cs-primary_font">07</span>
                        <span>
                          Oct <br />
                          2025
                        </span>
                      </div>
                    </div>
                    <div className="cs-post_right">
                      <h2 className="cs-post_title">
                        <Link to="/blog/details">
                          More Than Just Pretty: How Strategic UI/UX Design Delivers Measurable ROI
                        </Link>
                      </h2>
                      <div className="cs-post_subtitle">
                        For many businesses, "design" is the final coat of paint. It's the visual polish you add at the very
                        end—the colors, the fonts, the "pretty" elements...
                      </div>
                      <div className="cs-post_meta">
                        <div className="cs-post_avatar">
                          <div className="cs-post_avatar_img">
                            <img src="/assets/img/avatar_2.jpeg" alt="Avatar" />
                          </div>
                          <div className="cs-post_avatar_info">
                            <h4>Rumesh Siriwardhana</h4>
                            <p>Kurunagala, Sri Lanka</p>
                          </div>
                        </div>
                        <Link to="/blog/details" className="cs-text_btn">
                          <span>Read More</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="cs-post cs-style3">
                    <div className="cs-post_left">
                      <div className="cs-posted_by">
                        <span className="cs-primary_font">28</span>
                        <span>
                          Sep <br />
                          2025
                        </span>
                      </div>
                    </div>
                    <div className="cs-post_right">
                      <h2 className="cs-post_title">
                        <Link to="/blog/details2">
                          Custom Web Development vs. Templates: Why a 'Boutique' Build is More Profitable
                        </Link>
                      </h2>
                      <div className="cs-post_subtitle">
                        You need a new website. The first impulse is to look at popular, template-based platforms like
                        WordPress, Wix, or Squarespace. They're tempting—they promise a fast, easy, and cheap way to get
                        online...
                      </div>
                      <div className="cs-post_meta">
                        <div className="cs-post_avatar">
                          <div className="cs-post_avatar_img">
                            <img src="/assets/img/avatar_3.jpeg" alt="Avatar" />
                          </div>
                          <div className="cs-post_avatar_info">
                            <h4>Jaliya Madushanka</h4>
                            <p>Colombo, Sri Lanka</p>
                          </div>
                        </div>
                        <Link to="/blog/details2" className="cs-text_btn">
                          <span>Read More</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="cs-post cs-style3">
                    <div className="cs-post_left">
                      <div className="cs-posted_by">
                        <span className="cs-primary_font">20</span>
                        <span>
                          Sep <br />
                          2025
                        </span>
                      </div>
                    </div>
                    <div className="cs-post_right">
                      <h2 className="cs-post_title">
                        <Link to="/blog/details3">
                          Mobile App vs. Responsive Website: When Does Your Business *Really* Need a Custom App?
                        </Link>
                      </h2>
                      <div className="cs-post_subtitle">
                        Every business owner sees the same thing: their customers are on their phones. The immediate,
                        tempting thought is, "We need a mobile app!"
                      </div>
                      <div className="cs-post_meta">
                        <div className="cs-post_avatar">
                          <div className="cs-post_avatar_img">
                            <img src="/assets/img/avatar_2.jpeg" alt="Avatar" />
                          </div>
                          <div className="cs-post_avatar_info">
                            <h4>Rumesh Siriwardhana</h4>
                            <p>Kurunagala - Sri Lanka</p>
                          </div>
                        </div>
                        <Link to="/blog/details3" className="cs-text_btn">
                          <span>Read More</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="cs-height_145 cs-height_lg_70"></div>
      </section>

      {/* CTA Section */}
      <section>
        <div className="container">
          <div className="cs-cta cs-style1 cs-bg text-center cs-shape_wrap_1 cs-position_1" data-src="/assets/img/cta_bg.jpeg">
            <div className="cs-shape_1"></div>
            <div className="cs-shape_1"></div>
            <div className="cs-shape_1"></div>
            <div className="cs-cta_in">
              <h2 className="cs-cta_title cs-semi_bold cs-m0">
                Let's disscuse make <br />
                something <i>cool</i> together
              </h2>
              <div className="cs-height_70 cs-height_lg_30"></div>
              <Link to="/contact" className="cs-text_btn wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <span>Apply For Meeting</span>
                <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M25.5307 6.53033C25.8236 6.23744 25.8236 5.76256 25.5307 5.46967L20.7577 0.696699C20.4648 0.403806 19.99 0.403806 19.6971 0.696699C19.4042 0.989593 19.4042 1.46447 19.6971 1.75736L23.9397 6L19.6971 10.2426C19.4042 10.5355 19.4042 11.0104 19.6971 11.3033C19.99 11.5962 20.4648 11.5962 20.7577 11.3033L25.5307 6.53033ZM0.000366211 6.75H25.0004V5.25H0.000366211V6.75Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

