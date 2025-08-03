import Marquee from "react-fast-marquee";

const images = ["https://i.postimg.cc/VLXQ554v/image1.jpg",
"https://i.postimg.cc/8sQ2tVkT/image2.jpg",
"https://i.postimg.cc/xdpTgqwY/image3.jpg",
"https://i.postimg.cc/g2dJ2Cy9/image4.jpg",
"https://i.postimg.cc/FKHHj0nD/image5.jpg",

"https://i.postimg.cc/WzLVfZXR/image7.jpg" ,
"https://i.postimg.cc/Qxg8wf2f/image8.jpg",
"https://i.postimg.cc/y8vVYkY9/image9.jpg"
 
];

export default function ImageMarquee() {
  return (
    <>
       <hr className="my-5" />
       <h1 className="text-capitalize text-center text-warning">Hotizontal Marquee</h1>
    <div style={{ maxWidth: "100%", overflow: "hidden" }}>
      <Marquee speed={100} gradient={false}>
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`slide-${i}`}
            style={{
              height: "300px",
              marginRight:'10px',
              borderRadius: "10px"
            }}
          />
        ))}
      </Marquee>
    </div>
    </>
  );
}
