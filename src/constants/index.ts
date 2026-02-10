import {
  nitap,
  webdev,
  frontend,
  uiux,
  ai,
  port,
  hms,
  aws,
  html,
  java,
  css,
  javascript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  threejs,
} from "../assets";

/* ================= NAV LINKS ================= */

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

/* ================= SERVICES ================= */

export const services = [
  {
    title: "Web Developer",
    icon: webdev,
  },
  {
    title: "Frontend Developer",
    icon: frontend,
  },
  {
    title: "UI/UX Developer",
    icon: uiux,
  },
  {
    title: "Java Programmer",
    icon: java,
  },
];

/* ================= TECHNOLOGIES ================= */

export const technologies = [
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "AWS", icon: aws },
];

/* ================= PROJECTS ================= */

export const projects = [
  {
    name: "Hostel Management System",
    description:
      "Full-stack hostel management application designed for 2500+ students.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "aws", color: "green-text-gradient" },
    ],
    image: hms,
    sourceCodeLink: "https://github.com/sreeramvasisht9",
  },
  {
    name: "Early Action Recognition",
    description:
      "AI/ML project using deep learning for action prediction.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "AI/ML", color: "green-text-gradient" },
    ],
    image: ai,
    sourceCodeLink: "https://github.com/sreeramvasisht9",
  },
  {
    name: "3D Portfolio Website",
    description:
      "Interactive 3D developer portfolio built with React & Three.js.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "threejs", color: "green-text-gradient" },
    ],
    image: port,
    sourceCodeLink: "https://github.com/sreeramvasisht9",
  },
];

/* ================= EXPERIENCE ================= */

export const experiences = [
  {
    title: "UI/UX Developer",
    companyName: "NIT Andhra Pradesh",
    icon: nitap,
    iconBg: "#E6DEDD",
    date: "Apr 2024 - Aug 2024",
    points: [
      "Designed intuitive UI/UX for a hostel management system used by 2500+ students.",
      "Created wireframes, prototypes, and responsive layouts using Figma and React.",
      "Improved usability, navigation flow, and accessibility of the application.",
      "Collaborated with developers to implement user-friendly frontend features.",
    ],
  },
  {
    title: "Frontend Developer",
    companyName: "NIT Andhra Pradesh",
    icon: nitap,
    iconBg: "#383E56",
    date: "May 2025 - July 2025",
    points: [
      "Developed responsive web applications using React, JavaScript, and Tailwind CSS.",
      "Built reusable UI components and improved website performance.",
      "Integrated frontend with backend APIs and optimized user experience.",
      "Worked closely with UI/UX designers to implement modern interfaces.",
    ],
  },
  {
    title: "AI/ML Developer (Project)",
    companyName: "Early Action Recognition Project",
    icon: nitap,
    iconBg: "#E6DEDD",
    date: "Aug 2025 - Nov 2025",
    points: [
      "Developed deep learning model for early human action recognition from videos.",
      "Used MViT V2 and Neural ODE for temporal feature extraction.",
      "Improved prediction accuracy with optimized training pipelines.",
      "Worked on preprocessing, model training, and evaluation using AI frameworks.",
    ],
  },
];
