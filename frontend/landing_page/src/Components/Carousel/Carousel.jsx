import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1000,
  };

  return (
    <div className="container-fluid p-0 mt-3"> {/* full width */}
      <Slider {...settings}>
        <div>
          <img
            src="/images/image1.png"
            alt="Slide 1"
            style={{ height: "500px", width: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
        <div>
          <img
            src="/images/image3.png"
            alt="Slide 2"
            style={{ height: "500px", width: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
        <div>
          <img
            src="/images/image4.png"
            alt="Slide 3"
            style={{ height: "500px", width: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
        <div>
          <img
            src="/images/image5.png"
            alt="Slide 4"
            style={{ height: "500px", width: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </Slider>
    </div>
  );
}

export default Carousel;
