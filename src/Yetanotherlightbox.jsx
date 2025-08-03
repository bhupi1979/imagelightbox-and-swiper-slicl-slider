import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// सभी plugins इम्पोर्ट करें
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";

// प्रत्येक plugin की CSS
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";

// Slides के लिए image array बनाएँ
const slides = [
  {
    src:"https://i.postimg.cc/VLXQ554v/image1.jpg",
    alt: "fist",
    title: "fist"
  },
  {
    src: "https://i.postimg.cc/8sQ2tVkT/image2.jpg",
    alt: "second",
    title: "sceond"
  },
  {
    src: "https://i.postimg.cc/xdpTgqwY/image3.jpg",
    alt: "third",
    title: "third"
  },
  {
    src:"https://i.postimg.cc/g2dJ2Cy9/image4.jpg" ,
    alt: "fourth",
    title: "fist"
  },
  {
    src: "https://i.postimg.cc/FKHHj0nD/image5.jpg",
    alt: "fifth",
    title: "sceond"
  },
  {
    src: "https://i.postimg.cc/bY7rKDsw/image6.jpg",
    alt: "sixth",
    title: "third"
  }
]

// Main Photo Album Component
export default function PhotoAlbumHindi() {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
 const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
    setOpen(true);
  };
  return (
    <div className="container p-4 mb-5 ">
      <h1 className="text-black text-cneter">Yet another image light box</h1>
       <div className="row">
        {slides.map((slide, index) => (
          <div className="col-lg-4 mt-3">
          <img

            key={index}
            src={slide.src}
            alt={slide.title}
            onClick={() => handleThumbnailClick(index)}
            className="image1"
          />
          </div>
        ))}
      </div>
    

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        plugins={[Captions, Thumbnails, Zoom, Fullscreen, Slideshow]}
         index={currentIndex}
        captions={{ showToggle: true }}
        zoom={{ maxZoomPixelRatio: 2 }}
        slideshow={{ autoplay: true, delay: 3000 }}
      />
    </div>
  )
}
