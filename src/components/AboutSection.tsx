import SocialMediaLinks from "./SocialMediaLinks";
import { useInView } from "react-intersection-observer";
import bootstrapIcon from "../assets/icons/bootstrap.svg";
import cssIcon from "../assets/icons/css.svg";
import javascriptIcon from "../assets/icons/javascript.svg";
import nextjsIcon from "../assets/icons/nextjs.svg";
import phpIcon from "../assets/icons/php.svg";
import reactIcon from "../assets/icons/react.svg";
import sassIcon from "../assets/icons/sass.svg";
import typescriptIcon from "../assets/icons/typescript.svg";
import wordpressIcon from "../assets/icons/wordpress.svg";
import htmlIcon from "../assets/icons/html.svg";
import laravelIcon from "../assets/icons/laravel.svg";
import xmlIcon from "../assets/icons/xml.svg";

const useInViewOptions = {
  triggerOnce: true,
  threshold: 0.2,
  delay: 200,
};

const AboutSection = () => {
  const { ref: refFrameworks, inView: inViewFrameworks } =
    useInView(useInViewOptions);
  const { ref: refLanguages, inView: inViewLanguages } =
    useInView(useInViewOptions);
  const { ref: refTools, inView: inViewTools } = useInView(useInViewOptions);
  const { ref: refSkills, inView: inViewSkills } = useInView(useInViewOptions);

  return (
    <>
      <div className="container mt-5 mb-4">
        <div className="row g-5 align-items-center">
          <div className="col-12 col-lg-6 mb-4">
            <div className="row">
              <div
                className={`col-6 col-lg-6 ${inViewFrameworks ? "fade-in-top" : "invisible"}`}
                ref={refFrameworks}
              >
                {/* Frameworks / Libraries */}
                <h3 className="fs-4 heading-text">Frameworks</h3>
                <ul className="list-group mb-5">
                  <li className="list-group-item list-group-item-action card-background thin-border text-laravel">
                    <img
                      src={laravelIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="Laravel Icon"
                    />
                    Laravel
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-next">
                    <img
                      src={nextjsIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="Nextjs Icon"
                    />
                    Next.js
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-react">
                    <img
                      src={reactIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="React Icon"
                    />
                    React
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-wordpress">
                    <img
                      src={wordpressIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="WordPress Icon"
                    />
                    WordPress
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-bootstrap">
                    <img
                      src={bootstrapIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="Bootstrap Icon"
                    />
                    Bootstsrap
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-sass">
                    <img
                      src={sassIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="SASS Icon"
                    />
                    SASS
                  </li>
                </ul>
              </div>
              <div
                className={`col-6 col-lg-6 ${inViewLanguages ? "fade-in-top" : "invisible"}`}
                ref={refLanguages}
              >
                {/* Languages */}
                <h3 className="fs-4 heading-text">Languages</h3>
                <ul className="list-group mb-5">
                  <li className="list-group-item list-group-item-action card-background thin-border text-php">
                    <img
                      src={phpIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="PHP Icon"
                    />
                    PHP
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-ts">
                    <img
                      src={typescriptIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="TypeScript Icon"
                    />
                    TypeScript
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-js">
                    <img
                      src={javascriptIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="JavaScript Icon"
                    />
                    JavaScript
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-css">
                    <img
                      src={cssIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="CSS Icon"
                    />
                    CSS
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-html">
                    <img
                      src={htmlIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="HTML Icon"
                    />
                    HTML
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border text-xml">
                    <img
                      src={xmlIcon}
                      width={25}
                      height={25}
                      className="mb-1 me-3"
                      alt="XML Icon"
                    />
                    XML
                  </li>
                </ul>
              </div>
            </div>

            <div className="row">
              <div
                className={`col-6 col-lg-6 ${inViewTools ? "fade-in-top" : "invisible"}`}
                ref={refTools}
              >
                {/* Tools */}
                <h3 className="fs-4 heading-text">Tools</h3>
                <ul className="list-group mb-lg-5">
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-git me-3"></i>Git
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-easel me-3"></i>Figma
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-camera me-3"></i>Photoshop
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-filetype-json me-3"></i>Postman
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-filetype-js me-3"></i>Vercel
                  </li>
                </ul>
              </div>
              <div
                className={`col-6 col-lg-6 ${inViewSkills ? "fade-in-top" : "invisible"}`}
                ref={refSkills}
              >
                {/* Soft Skills */}
                <h3 className="fs-4 heading-text">Soft Skills</h3>
                <ul className="list-group mb-lg-5">
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-alarm me-3"></i>Efficient Time
                    Management
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-person me-3"></i>Strong Leadership
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-people me-3"></i>Collaborative Teamwork
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-gear me-3"></i>Effective Organisation
                  </li>
                  <li className="list-group-item list-group-item-action card-background thin-border body-text">
                    <i className="bi bi-chat me-3"></i>Consistent Communication
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6 mb-4">
            <h2 className="fs-6 m-0 heading-text">Who am I?</h2>
            <h3 className="fs-1 mb-3 heading-text text-shadow-small">
              Full Stack Developer
            </h3>
            <p className="text-justify body-text mb-4">
              I have a passion for creating intuitive front-end layouts that are
              largely focused on UX and accessibility, as well as functional
              back-end systems that help you achieve your goals. Some of my
              other hobbies include photography, playing guitar, music and
              aviation which I like to spend my free time indulging in.
            </p>
            <p className="text-justify body-text mb-2">
              In the three years after graduating high school I have been
              working towards a full-stack qualifications at North Metropolitan
              TAFE. The qualifications that I have completed during this time
              include the:
            </p>
            <ul className="body-text mb-4">
              <li>
                Certificate IV in Information Technology (Web Development)
              </li>
              <li>
                Diploma of Information Technology (Front End Web Development)
              </li>
              <li>
                Diploma of Information Technology (Back End Web Development)
              </li>
            </ul>
            <p className="text-justify body-text mb-4">
              My favourite framework to work with would have to be Laravel as
              it's object-oriented nature and extensive out-of-the-box features
              make it very efficient and rewarding to develop with. I am a big
              stickler when it comes to neatness, especially with code quality
              which is why I also enjoy using TypeScript, not just to catch
              errors early but to create clean, maintainable and
              self-documenting code to benefit the next developer.
            </p>
            <p className="text-justify body-text mb-4">
              Recently, as part of my Back End Diploma, I have been encouraged
              to utilise large language models (LLMs) to assist with coding. I
              was against the idea at first, as I had always believed that using
              AI to write code would hinder my learning. However, after giving
              it a fair chance, I now realise that software development is more
              about understanding fundamental concepts and being able to make
              justified design decisions than simply memorising syntax.
            </p>
            <p className="text-justify body-text mb-5">
              This has changed my perspective on how developers should approach
              AI-assisted development. I now believe that LLMs can be valuable
              tools when coding. However, the developer's focus should be on
              providing clear and detailed instructions, restricting the LLM to
              the scope of the project or task, reviewing and testing its
              output, and efficiently managing resource and credit usage, rather
              than simply saying "build this" and committing the changes to the
              repository. Ultimately, the developer should remain responsible
              for the quality, security and maintainability of the code being
              produced.
            </p>
            <p className="secondary-text">
              <strong>Email:</strong> tylerdewitdev@gmail.com
            </p>
            <SocialMediaLinks />
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutSection;
