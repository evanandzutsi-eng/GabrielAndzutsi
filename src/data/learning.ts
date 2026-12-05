import type { Book, LearningCategory } from "../types";

export const book: Book = {
  title: "An Introduction to Mathematics for Economics Made Easy",
  description:
    "A learning resource described in a 2020 author biography as a book written in clear and simple English to make the learning and teaching of Mathematics for Economics easier.",
  source:
    "Identified in the author biography accompanying the 2020 World Journal of Innovative Research paper.",
  status:
    "Publication details are awaiting confirmation. The book is not presented here as a verified publication record.",
  pendingDetails: [
    "Publisher — to be confirmed",
    "Publication year — to be confirmed",
    "ISBN — to be confirmed",
    "Edition and page count — to be confirmed",
    "Authorship status — to be confirmed",
  ],
};

export const learningCategories: LearningCategory[] = [
  {
    title: "Economics learning resources",
    description:
      "Topic guides, reading pathways and explanatory material for core Economics concepts.",
    status: "In preparation",
  },
  {
    title: "Mathematical Economics",
    description:
      "Worked examples and revision support for quantitative methods in Economics.",
    status: "In preparation",
  },
  {
    title: "Study materials",
    description:
      "Lecture notes, course outlines and supplementary materials once approved for release.",
    status: "Awaiting approval",
  },
  {
    title: "Research guidance",
    description:
      "Guidance on research questions, methodology and responsible academic practice.",
    status: "In preparation",
  },
  {
    title: "Academic writing",
    description:
      "Support with structure, argument, referencing and clear scholarly communication.",
    status: "In preparation",
  },
  {
    title: "Assessment resources",
    description:
      "Revision guidance and assessment preparation materials for students.",
    status: "Awaiting approval",
  },
];

export const learningHubNote =
  "This learning hub is being prepared. No course files, lecture notes, grades or downloadable materials are published yet, and this website is not a learning management system.";
