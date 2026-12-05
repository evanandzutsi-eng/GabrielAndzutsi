import type { Publication } from "../types";

export const publications: Publication[] = [
  {
    id: "concept-mapping-2025",
    year: 2025,
    date: "April 2025",
    title:
      "Effect of Concept Mapping Instructional Strategy on Secondary School Students' Academic Achievement in Economics in Akwanga Local Government Area, Nasarawa State",
    authors: ["Marcellina Oneshi Oduh", "Gabriel Akwashiki Andzutsi"],
    journal:
      "Nightingale International Journal of Educational Research and Development",
    volume: "8",
    issue: "8",
    pages: "138",
    doi: "10.70382/nijerd.v8i8.026",
    url: "https://doi.org/10.70382/nijerd.v8i8.026",
    linkLabel: "View DOI",
    summary:
      "The study examined whether concept mapping, compared with conventional instruction, improved Economics achievement among senior secondary school students in Akwanga Local Government Area.",
    methodology: [
      "Quasi-experimental pretest–posttest design.",
      "Population of 375 SS II Economics students across four public secondary schools.",
      "Purposive sample of 305 students.",
      "Economics Students Objectives Academic Test (ESOAT).",
      "Test-retest reliability coefficient of 0.81.",
      "Independent t-test and ANCOVA analysis.",
    ],
    findings:
      "Students taught using concept mapping recorded higher post-test mean scores than the control group. The study also reported differences involving gender and an interaction between teaching method and gender.",
    areas: [
      "Economics Education",
      "Instructional Strategies",
      "Educational Assessment",
    ],
  },
  {
    id: "educational-attainment-2024",
    year: 2024,
    date: "2024",
    title:
      "Impact of Educational Attainment on the Income Level of Civil Servants in Keffi Local Government Area of Nasarawa State",
    authors: ["Andzutsi, Gabriel Akwashiki"],
    journal: "International Journal of Economics Education Research",
    volume: "7",
    issue: "1",
    pages: "210–221",
    issn: "2635-3504 (Print); 2635-3512 (Online)",
    url: "https://iafee.org/wp-content/uploads/2024/06/Impact-of-Educational-Attainment-on-the-Income-Level-of-Civil-servants-Andzutsi-G.-A.-jeer-7-1-210-221.pdf",
    linkLabel: "Read published PDF",
    summary:
      "The study examined how educational attainment relates to the income levels of civil servants in Keffi Local Government Area, Nasarawa State.",
    methodology: [
      "Correlational quantitative research design.",
      "Population of 5,251 civil servants.",
      "Sample of 250 respondents selected through purposive and random sampling.",
      "178 questionnaires retrieved.",
      "Cronbach's Alpha reliability coefficient of 0.81.",
      "Mincer regression model.",
    ],
    findings:
      "Educational attainment at different levels was reported to have a positive and statistically significant relationship with civil servants' earnings. The study also reported a negative effect of experience on earnings as individuals aged.",
    areas: ["Human Capital", "Education & Income", "Economics"],
  },
  {
    id: "item-sequence-2020",
    year: 2020,
    date: "October 2020",
    title:
      "Effect of Changes in Item-Sequence on Students Academic Achievement in Multiple-Choice Test of Mathematical-Economics in Colleges of Education, Lagos State Nigeria",
    authors: [
      "Galle Salihu Abdullahi",
      "Paul Vincent",
      "Andzutsi Gabriel Akwashiki",
    ],
    journal: "World Journal of Innovative Research",
    volume: "9",
    issue: "4",
    pages: "69–76",
    issn: "2454-8236",
    url: "https://www.wjir.org/download_data/WJIR0904032.pdf",
    linkLabel: "Read published PDF",
    summary:
      "The study investigated whether changing the sequence of items in multiple-choice Mathematical Economics tests affected students' academic achievement in Colleges of Education in Lagos State.",
    methodology: [
      "Repeated-measures, two-group within-subject experimental design.",
      "Population of 3,420 NCE I Economics students.",
      "Sample of 240 students from two Colleges of Education.",
      "40-item Mathematical-Economics Achievement Test.",
      "Validity index of 0.94 and reliability index of 0.863.",
      "Paired-samples t-test analysis.",
    ],
    findings:
      "The study reported differences in student performance between the two question-sequence formats. Students performed better under test format A than format B when the question sequence changed. The authors recommended randomised test versions and consistent item arrangements for students.",
    areas: ["Mathematical Economics", "Educational Assessment"],
  },
];

export const publicationYears = [
  ...new Set(publications.map((publication) => publication.year)),
].sort((a, b) => b - a);
