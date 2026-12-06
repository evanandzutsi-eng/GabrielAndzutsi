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
    "Cover supplied by the author. Title, subtitle, authorship, publisher and ISBN are reproduced from the printed cover.",
  status:
    "The cover is supplied by the author. The publication year is not shown on the cover and remains to be confirmed.",
  pendingDetails: [
    "Publication year - to be confirmed",
    "Edition and page count - to be confirmed",
    "ISBN reproduced as printed; format not independently verified",
  ],
  earlierTitle: "An Introduction to Mathematics for Economics Made Easy",
  earlierNote:
    "Publication details remain unconfirmed; source: 2020 author biography.",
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
