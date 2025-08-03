import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './swiper.css'
//import SwiperCore, { Autoplay, FreeMode, Mousewheel } from 'swiper';
//import { useEffect } from 'react'
//SwiperCore.use([Autoplay, FreeMode, Mousewheel]);
import { Autoplay, FreeMode, Mousewheel,Navigation,Pagination } from 'swiper/modules';

let images=["https://i.postimg.cc/VLXQ554v/image1.jpg",
"https://i.postimg.cc/8sQ2tVkT/image2.jpg",
"https://i.postimg.cc/xdpTgqwY/image3.jpg",
"https://i.postimg.cc/g2dJ2Cy9/image4.jpg",
"https://i.postimg.cc/FKHHj0nD/image5.jpg",

"https://i.postimg.cc/WzLVfZXR/image7.jpg" ,
"https://i.postimg.cc/Qxg8wf2f/image8.jpg",
"https://i.postimg.cc/y8vVYkY9/image9.jpg" ]
    //

export default function BootstrapSwiperSlidercustom() {
  //  const [swiperReady, setSwiperReady] = useState(false);
  // useEffect(() => {
  //   SwiperCore.use([Autoplay, FreeMode, Mousewheel]);
  //   setSwiperReady(true)
  // }, [])
  // if(!swiperReady) return null
  return (
    
    <div className="container py-5 mx-auto" >
              <h1 className='text-danger'>custom swiper</h1>
      {/* 🔁 Horizontal Slider with Autoplay */}
      <h4 className="mb-3">Horizontal Slider</h4>
      <div className='gallery-wrapper '>
      <Swiper
      modules={[Autoplay,Navigation,Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={true}
        pagination={{ clickable: true }}
          className="my-swiper"
      >
        {images.map((src,i) => (
          <SwiperSlide key={i}>
                            <img src={src} alt={i} className="img-fluid"  />

            {/* <div className="card text-center">
              <div className="card-body bg-primary text-white">
              </div>
            </div> */}
          </SwiperSlide>
        ))}
      </Swiper>
       
</div>
      <hr className="my-5" />

      {/* 🔃 Vertical Slider */}
      <h4 className="mb-3">Vertical Slider</h4>
      <Swiper
       modules={[Autoplay, Mousewheel,Navigation,Pagination]}
        direction="vertical"
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 2500 }}
        mousewheel
        style={{ height: '600px',width:'100%' }}
        navigation={false}
        pagination={{ clickable: true }}
        
      >
        {images.map((src,i) => (
          <SwiperSlide key={i}>
          <img src={src} alt={i} className="img-fluid" width={'95%'} />

            {/* <div className="card text-center">
              <div className="card-body bg-success text-white">
              </div>
            </div> */}
          </SwiperSlide>
        ))}
      </Swiper>

      <hr className="my-5" />

      {/* 📜 Marquee-like Continuous Slide */}
      <h4 className="mb-3">Marquee Continuous Slide</h4>
      <Swiper
       modules={[Autoplay, FreeMode]}
    
        slidesPerView={1}
        loop={true}
        speed={8000}
        freeMode={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        style={{width:'100%', height:'100%' }}
      >
        {images.map((src,i) => (
          <SwiperSlide key={i}>
                            <img src={src} alt={i} className="img-fluid" />
{/* 
            <div className="card text-center">
              <div className="card-body bg-warning text-dark">
              </div>
            </div> */}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
