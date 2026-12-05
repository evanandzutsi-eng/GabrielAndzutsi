import type { ResearchInterest } from "../types";

export const researchInterests: ResearchInterest[] = [
  {
    id: "economics-education",
    title: "Economics Education",
    description:
      "How Economics is taught, learned and understood in secondary schools and colleges of education.",
    context:
      "Connects curriculum delivery with student understanding and measurable learning outcomes.",
    relatedPublicationIds: ["concept-mapping-2025"],
  },
  {
    id: "instructional-strategies",
    title: "Instructional Strategies and Concept Mapping",
    description:
      "Structured, student-centred teaching methods that help learners organise and connect economic ideas.",
    context:
      "Concept mapping is examined as an instructional strategy for improving achievement in Economics.",
    relatedPublicationIds: ["concept-mapping-2025"],
  },
  {
    id: "measurement-assessment",
    title: "Educational Measurement and Assessment",
    description:
      "Test design, item sequencing, validity, reliability and the evaluation of academic achievement.",
    context:
      "Assessment is studied as both a measurement tool and a factor that can shape student performance.",
    relatedPublicationIds: ["concept-mapping-2025", "item-sequence-2020"],
  },
  {
    id: "mathematical-economics",
    title: "Mathematical Economics",
    description:
      "Quantitative approaches to economic concepts and the assessment of Mathematical Economics learning.",
    context:
      "Published work examines achievement in multiple-choice Mathematical Economics examinations.",
    relatedPublicationIds: ["item-sequence-2020"],
  },
  {
    id: "educational-technology",
    title: "Educational Technology and E-learning",
    description:
      "The availability and utilisation of digital learning tools in Economics teaching.",
    context:
      "Linked to a publicly listed postgraduate research topic on e-learning tools in North-Central Nigerian universities.",
    relatedPublicationIds: [],
    relatedTopic: "Listed postgraduate research topic",
  },
  {
    id: "human-capital",
    title: "Human Capital Development",
    description:
      "Education as an investment in skills, productivity and individual economic capacity.",
    context:
      "Frames educational attainment as a form of human capital with measurable economic consequences.",
    relatedPublicationIds: ["educational-attainment-2024"],
  },
  {
    id: "education-income",
    title: "Education, Income and Economic Outcomes",
    description:
      "The relationship between educational attainment, earnings and economic wellbeing.",
    context:
      "Published research examines how levels of education relate to the income of civil servants.",
    relatedPublicationIds: ["educational-attainment-2024"],
  },
];

export const researchNote =
  "These research themes are editorial categories drawn from the documented publications and the publicly listed research topic. They are not presented as a verbatim statement of interests supplied by Dr. Gabriel Akwashiki Andzutsi and remain subject to his approval.";
