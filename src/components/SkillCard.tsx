import { useInView } from "react-intersection-observer";

interface SkillCardProps {
  skill: {
    id: number;
    icon: string;
    title: string;
    text: string;
  };
}

const SkillCard = ({ skill }: SkillCardProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
    delay: 200,
  });

  return (
    <div
      className={`card mt-4 mb-4 card-background thin-border ${
        inView ? "fade-in-left" : "invisible"
      }`}
      ref={ref}
    >
      <div className="card-body">
        <i className={`${skill.icon} heading-text`}></i>
        <h3 className="card-title fs-5 d-inline heading-text">{skill.title}</h3>
        <p className="card-text body-text">{skill.text}</p>
      </div>
    </div>
  );
};

export default SkillCard;
