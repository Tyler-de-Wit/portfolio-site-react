interface Skill {
  id: number;
  icon: string;
  title: string;
  text: string;
}

const skillCards: Skill[] = [
  {
    id: 1,
    icon: "bi bi-window me-3 fs-5",
    title: "Front-end Development",
    text: "Creating responsive, intuitive and visually engaging interfaces with a strong focus on user experience and accessibility.",
  },
  {
    id: 2,
    icon: "bi bi-hdd-rack me-3 fs-5",
    title: "Back-end Development",
    text: "Developing robust and maintainable back-end systems using modern frameworks like Laravel.",
  },
  {
    id: 3,
    icon: "bi bi-braces me-3 fs-5",
    title: "API Development & Integration",
    text: "Designing RESTful APIs as well as integrating and synchronising external services to extend application functionality.",
  },
  {
    id: 4,
    icon: "bi bi-database me-3 fs-5",
    title: "Database Design",
    text: "Designing and optimising relational and NoSQL databases with consideration for performance, scalability and data integrity.",
  },
  {
    id: 5,
    icon: "bi bi-shield-check me-3 fs-5",
    title: "Software Quality Assurance",
    text: "Maintaining code quality through automated testing, consistent coding standards and thoughtful / purposeful architectural decisions.",
  },
];

export default skillCards;
