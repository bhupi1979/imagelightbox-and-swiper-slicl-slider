import './VM.css';

const images = ["https://i.postimg.cc/VLXQ554v/image1.jpg",
"https://i.postimg.cc/8sQ2tVkT/image2.jpg",
"https://i.postimg.cc/xdpTgqwY/image3.jpg",
"https://i.postimg.cc/g2dJ2Cy9/image4.jpg",
"https://i.postimg.cc/FKHHj0nD/image5.jpg",

"https://i.postimg.cc/WzLVfZXR/image7.jpg" ,
"https://i.postimg.cc/Qxg8wf2f/image8.jpg",
"https://i.postimg.cc/y8vVYkY9/image9.jpg"
  
];

export default function VerticalImageMarquee() {
  return (
    <>
     <hr className="my-5" />
       <h1 className="text-capitalize text-center text-warning">verticle Marquee</h1>
    <div className="marquee-container">
      <div className="marquee-content">
        {[...images,...images].map((src, i) => (
          <div className="marquee-item" key={i}>
            <img src={src} alt={`slide-${i}`} style={{ height: "500px", borderRadius: "10px",width:'100%' }} />
          </div>
        ))}
      </div>
    </div>
      <hr className="my-5" />
    </>
  );
}
