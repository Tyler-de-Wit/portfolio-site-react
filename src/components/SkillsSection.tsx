import skillCards from "../data/skillCards";
import SkillCard from "./SkillCard";

const SkillsSection = () => {
  return (
    <>
      <h2 className="text-shadow-small">Skills</h2>

      {skillCards.map((skill) => (
        <SkillCard key={skill.id} skill={skill} />
      ))}
    </>
  );
};

export default SkillsSection;
