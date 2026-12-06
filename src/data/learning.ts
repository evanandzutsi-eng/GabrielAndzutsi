import type { Book, LearningCategory } from "../types";

export const book: Book = {
  title: "Intermediate Macroeconomics",
  subtitle: "Theory, Policy and the Nigerian Economy",
  authors: ["Andzutsi Gabriel Akwashiki", "Zhelo Job Ibrahim"],
  publisher: "Animation Publishers",
  isbn: "978-62116-7-1",
  cover: "/book-cover.jpg",
  coverAlt:
    "Cover of Intermediate Macroeconomics: Theory, Policy and the Nigerian Economy by Andzutsi Gabriel Akwashiki and Zhelo Job Ibrahim",
  description:
    "A book on intermediate macroeconomics that examines theory and policy in the context of the Nigerian economy.",
  source:
    "Title, subtitle, authorship, publisher and ISBN are reproduced from the printed cover.",
  earlierTitle: "An Introduction to Mathematics for Economics Made Easy",
  earlierNote: "Mentioned in a 2020 author biography.",
};

export const learningCategories: LearningCategory[] = [
  {
    title: "Economics learning resources",
    description:
      "Topic guides, reading pathways and explanatory material for core Economics concepts.",
  },
  {
    title: "Mathematical Economics",
    description:
      "Worked examples and revision support for quantitative methods in Economics.",
  },
  {
    title: "Study materials",
    description:
      "Lecture notes, course outlines and supplementary materials.",
  },
  {
    title: "Research guidance",
    description:
      "Guidance on research questions, methodology and responsible academic practice.",
  },
  {
    title: "Academic writing",
    description:
      "Support with structure, argument, referencing and clear scholarly communication.",
  },
  {
    title: "Assessment resources",
    description:
      "Revision guidance and assessment preparation materials for students.",
  },
];

export const learningHubNote =
  "No course files, lecture notes, grades or downloadable materials are published here yet, and this website is not a learning management system.";
