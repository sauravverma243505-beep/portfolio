// ---------------------------------------------------------------
// EDIT THIS FILE to update your details. Everything on the site
// reads from here.
// ---------------------------------------------------------------

export const profile = {
  name: "Sourav Varma",
  role: "B.Tech CSE student, 2nd year",
  location: "India",
  email: "saurabh97605842@gmail.com",
  // TODO: replace these with your real profile URLs
  github: "https://github.com/your-github-username",
  leetcode: "https://leetcode.com/u/your-leetcode-username/",
};

export type Project = {
  title: string;
  status: string;
  summary: string;
  points: string[];
  tech: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Smart Calculator",
    status: "Completed",
    summary:
      "A calculator that goes beyond the basic four operations, built to practise core programming logic.",
    points: [
      "Handles arithmetic and a few extra operations",
      "Basic input validation, such as divide-by-zero",
      "Written to practise functions and control flow",
    ],
    tech: ["Python", "Java basics"],
  },
  {
    title: "Smart Energy Meter",
    status: "Prototype / learning project",
    summary:
      "A project that measures and displays electricity usage so consumption is easier to understand.",
    points: [
      "Explores how usage readings can be tracked and shown",
      "Helped me connect programming with real-world data",
      "Still a prototype, with room to improve accuracy and features",
    ],
    tech: ["Embedded / IoT concepts", "Programming"],
  },
  {
    title: "Students Academic Performance Analysis",
    status: "Completed",
    summary:
      "An analysis of student marks to find simple patterns such as averages, top and low scorers, and subject trends.",
    points: [
      "Organises student data and calculates basic statistics",
      "Uses simple queries and scripts to answer questions about the data",
      "My first step into working with data",
    ],
    tech: ["Python", "SQL"],
  },
];

export type Skill = { name: string; level: string; note: string };

export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", level: "Learning", note: "Comfortable with basics, scripts and small projects." },
      { name: "Java", level: "Learning", note: "Learning OOP concepts: classes, objects, inheritance." },
      { name: "SQL", level: "Learning", note: "SELECT, WHERE, JOIN and GROUP BY on small datasets." },
    ],
  },
  {
    title: "Computer Science",
    items: [
      { name: "Data Structures & Algorithms", level: "Beginner", note: "Arrays, strings and basic searching and sorting. Solving easy problems on LeetCode." },
      { name: "Problem solving", level: "Beginner", note: "Practising regularly to build consistency." },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git & GitHub", level: "Beginner", note: "Commits, repositories and pushing my own projects." },
      { name: "VS Code", level: "Everyday use", note: "My main editor." },
    ],
  },
];

export const currentlyLearning = [
  "Object-oriented programming in Java",
  "Easy-level DSA problems on LeetCode",
  "Writing better SQL queries",
  "Building small projects end to end",
];
