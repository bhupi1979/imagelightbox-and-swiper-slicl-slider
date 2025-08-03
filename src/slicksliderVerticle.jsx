import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./slick.css"; // your custom CSS

const images = ["https://i.postimg.cc/VLXQ554v/image1.jpg",
"https://i.postimg.cc/8sQ2tVkT/image2.jpg",
"https://i.postimg.cc/xdpTgqwY/image3.jpg",
"https://i.postimg.cc/g2dJ2Cy9/image4.jpg",
"https://i.postimg.cc/FKHHj0nD/image5.jpg",

"https://i.postimg.cc/WzLVfZXR/image7.jpg" ,
"https://i.postimg.cc/Qxg8wf2f/image8.jpg",
"https://i.postimg.cc/y8vVYkY9/image9.jpg"];
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      className="custom-arrow next-arrow"
      onClick={onClick}
    >
      ➡
    </div>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      className="custom-arrow prev-arrow"
      onClick={onClick}
    >
      ⬅
    </div>
  );
};

export default function SlickSliderCustomverticle() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    arrows: true,
    autoplaySpeed: 3000,
    speed:500,
    fade: true,     
    
    slidesToShow: 1,
    slidesToScroll: 1,
     nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
    appendDots: dots => (
      <div style={{ bottom: '0', position: 'relative' }}>
        <ul style={{ margin: 0 }}> {dots} </ul>
      </div>
    )
  };

  return (
<>
<h1 className="text-center text-danger mt-5 pt-5">This slick slider veticle </h1>
    <div className="slider-wrapper" >
      <Slider {...settings}>
        {images.map((src, i) => (
          <div key={i}>
            <img src={src} alt={`slide-${i}`} className="slider-img" />
          </div>
        ))}
      </Slider>
    </div>
    </>
  )
}
