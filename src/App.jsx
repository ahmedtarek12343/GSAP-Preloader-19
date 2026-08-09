import { useGSAP } from "@gsap/react";
import "./App.css";
import gsap from "gsap";
import { SplitText } from "gsap/all";

function App() {
  useGSAP(() => {
    const tl = gsap.timeline();
    const afterCenter = window.innerWidth / 2 + window.innerWidth / 12;
    const mainImg = document.querySelector(".main-img");
    const img = document.querySelector(".hero-frame");
    const imgPosLeft = img.getBoundingClientRect().left;
    const width = img.getBoundingClientRect().width;
    const finalPosition = afterCenter - imgPosLeft - width / 2;
    const arr = ["season", "header", "footer"];
    const changeText = document.querySelector(".change-text");

    const headline1 = new SplitText(".headline1", {
      type: "words",
      mask: "words",
      wordsClass: "line",
    });
    const headline2 = new SplitText(".headline2", {
      type: "words",
      mask: "words",
      wordsClass: "line",
    });
    const headline3 = new SplitText(".headline3", {
      type: "words",
      mask: "words",
      wordsClass: "line",
    });

    const preloadImages = () => {
      for (let i = 1; i <= 4; i++) {
        const preload = new Image();
        preload.src = `./image-${i}.png`;
      }
    };
    preloadImages();

    function setImagetoFixed() {
      const rect = img.getBoundingClientRect();

      gsap.set(img, {
        position: "fixed",
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        x: 0,
        y: 0,
      });

      gsap.to(img, {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        duration: 1,
        ease: "power2.out",
      });

      gsap.to(".line", {
        color: "white",
      });
    }

    function setTextPos() {
      const rect = img.getBoundingClientRect();
      const title1 = document.querySelector(".headline1");
      const title2 = document.querySelector(".headline2");
      const title3 = document.querySelector(".headline3");

      gsap.set(title2, {
        position: "fixed",
        top: rect.top,
        left: rect.left,
        x: 0,
        xPercent: -100,
        y: rect.height / 2,
        yPercent: -50,
      });

      gsap.set(title1, {
        position: "fixed",
        top: rect.top,
        left: rect.left,
        x: rect.width / 2,
        xPercent: -70,
        y: 0,
        yPercent: -100,
      });

      gsap.set(title3, {
        position: "fixed",
        top: rect.top,
        left: rect.left,
        x: rect.width / 2,
        xPercent: -50,
        y: rect.height,
        yPercent: 0,
      });
    }

    function changeHeaderText() {
      let count = 0;
      const timer = setInterval(() => {
        if (count < 3) {
          changeText.innerText = arr[count++];
        } else {
          clearInterval(timer);
        }
      }, 800);
    }

    function animateCounter(target, endValue, duration = 2) {
      const counterObj = { value: 0 };
      const counter = document.querySelector(target);

      gsap.to(counterObj, {
        value: endValue,
        duration,
        ease: "power2.inOut",
        onUpdate: () => {
          counter.innerText = Math.floor(counterObj.value)
            .toString()
            .padStart(3, "0");
        },
      });
    }

    function shuffleImage() {
      let count = 1;
      const timer = setInterval(() => {
        if (count < 18) {
          mainImg.src = `./image-${(count % 4) + 1}.png`;
          count++;
        } else {
          mainImg.src = `./image-1.png`;
          clearInterval(timer);
        }
      }, 150);
    }

    function releaseImageAndText() {
      gsap.set(img, {
        position: "relative",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        x: 0,
        y: 0,
      });

      const title1 = document.querySelector(".headline1");
      const title2 = document.querySelector(".headline2");
      const title3 = document.querySelector(".headline3");

      gsap.set(title1, {
        position: "absolute",
        top: title1.getBoundingClientRect().top,
        left: title1.getBoundingClientRect().left,
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
      });

      gsap.set(title2, {
        position: "absolute",
        top: title2.getBoundingClientRect().top,
        left: title2.getBoundingClientRect().left,
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
      });

      gsap.set(title3, {
        position: "absolute",
        top: title3.getBoundingClientRect().top,
        left: title3.getBoundingClientRect().left,
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
      });

      console.log(title1.getBoundingClientRect());
      console.log(title2.getBoundingClientRect());
      console.log(title3.getBoundingClientRect());
    }

    tl.to(img, {
      x: finalPosition,
      duration: 3,
      ease: "linear",
      onStart: () => {
        changeHeaderText();
        shuffleImage();
        animateCounter(".counter", 100, 3);
      },
      onComplete: () => {
        setTextPos();
      },
    })
      .to([".text-container", ".counter", ".info"], {
        opacity: 0,
        delay: 0.5,
        ease: "power2.out",
      })
      .to(".preloader", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        ease: "power2.out",
      })
      .from(headline1.words, {
        xPercent: 100,
        duration: 1,
        stagger: 0.05,
      })
      .from(
        headline2.words,
        {
          xPercent: 100,
          duration: 1,
          stagger: 0.05,
        },
        "<",
      )
      .from(
        headline3.words,
        {
          xPercent: 100,
          duration: 1,
          stagger: 0.05,
        },
        "<0.2",
      )
      .call(setImagetoFixed)
      .to(img, {
        duration: 1,
        onComplete: releaseImageAndText,
      });
  });
  return (
    <>
      <div className="h-screen overflow-hidden">
        {" "}
        <div className="absolute inset-0 z-5">
          <h2 className="text-[8vw] mix-blend-difference whitespace-nowrap uppercase font-semibold headline1 leading-none">
            Everything
          </h2>
          <h2 className="text-[8vw] mix-blend-difference whitespace-nowrap uppercase font-semibold headline2 leading-none">
            Beneath
          </h2>
          <h2 className="text-[8vw] mix-blend-difference whitespace-nowrap uppercase font-semibold headline3 leading-none">
            The Surface
          </h2>
        </div>
        <div className="preloader fixed inset-0 bg-gray-900" />
        <div className="relative h-full">
          <div className="hero-frame absolute w-[250px] h-auto bottom-40 left-5">
            <img
              src="./image-1.png"
              alt=""
              className="w-full h-full object-cover main-img aspect-video"
            />
          </div>
          <div className="text-container relative flex flex-col p-2 ">
            <h1 className="text-white tracking-tight leading-none font-semibold text-[11vw] uppercase">
              underlume
            </h1>
            <h2 className="text-white change-text tracking-tight self-end md:-mt-10 leading-none font-semibold text-[11vw] uppercase">
              Studios
            </h2>
          </div>
          <div className="counter absolute bottom-5 left-5 text-white text-[8vw] leading-none font-semibold">
            000
          </div>
          <div className="info absolute bottom-5 right-5 text-white text-md uppercase leading-none font-medium">
            Currently Developing
          </div>
        </div>
      </div>
      <div className="h-screen"></div>
    </>
  );
}

export default App;
