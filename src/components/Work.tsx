import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    number: "01",
    name: "Resort Management System",
    category: "Full Stack Web App",
    tools: "PHP, MySQL, HTML, CSS, JavaScript",
    description: "A comprehensive resort management platform handling bookings, user accounts, and admin operations.",
    image: "/images/placeholder.webp",
    link: "https://midnightblue-gerbil-714955.hostingersite.com/user/home.php",
  },
  {
    number: "02",
    name: "Claims Management System",
    category: "Full Stack Web App",
    tools: "React, Vite, Flask, Python",
    description: "An end-to-end claims processing system with user dashboards, status tracking, and admin controls.",
    image: "/images/placeholder.webp",
    link: "https://claims-bice.vercel.app/login",
  },
  {
    number: "03",
    name: "Monster Drink Website",
    category: "Frontend Web App",
    tools: "React, Vite, Three.js, GSAP",
    description: "An interactive and animated product showcase website with immersive 3D visuals and smooth transitions.",
    image: "/images/placeholder.webp",
    link: "https://monster-drink-xi.vercel.app/",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools &amp; Features</h4>
                <p>{project.tools}</p>
                <p className="work-desc">{project.description}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
