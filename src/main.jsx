import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PhotoAlbumHindi from './Yetanotherlightbox.jsx'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import BootstrapSwiperSlider from './Swipper.jsx'
import BootstrapSwiperSlidercustom from './customswiper.jsx'
import SlickSliderCustom from './customslickslider-horizontal.jsx'
import SlickSliderCustomverticle from './slicksliderVerticle.jsx'
import ImageMarquee from './Marquee.jsx'
import VerticalImageMarquee from './Verticlemarquee.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PhotoAlbumHindi/>
     <BootstrapSwiperSlider/> 
    {/* <BootstrapSwiperSlidercustom/> */}
    <SlickSliderCustom/>
    <SlickSliderCustomverticle/>
    <ImageMarquee/>
    <VerticalImageMarquee/>
  </StrictMode>,
)
