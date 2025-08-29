// data/workExperience.ts
import {
  FaBriefcase,
  FaPython,
  FaDatabase,
  FaChartBar,
  FaAws,
  FaReact,
  FaChalkboardTeacher,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";
import { SiPowerbi } from "react-icons/si";
import { PiMathOperationsFill } from "react-icons/pi";
import React from "react";

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  year: number;
  description: string[];
  skills: Skill[];
  logo: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Function Health",
    position: "Senior Software Engineer",
    duration: "Jan 2022 - Aug 2025",
    year: 2022,
    description: [
      "Led development of a patient-facing health insights platform using React, Next.js, and TypeScript, enhancing engagement with secure and responsive dashboards.",
      "Built and optimized backend services with Node.js and Java, reducing API latency by 35% and supporting large-scale diagnostic data pipelines.",
      "Deployed AWS Lambda serverless functions to process lab results in real time while managing millions of health records with AWS RDS.",
      "Implemented HIPAA-compliant data flows, role-based access, and automated testing frameworks that cut production bugs by 30%",
    ],
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "React.js", icon: FaReact },
      { name: "Mentoring", icon: FaChalkboardTeacher },
      { name: "AWS", icon: FaAws },
    ],
    logo: "/logos/functionHealth-logo.png", // Add the path to the Concordia University logo
  },
  {
    company: "Nuvalence",
    position: "Full Stack Developer",
    duration: "Dec 2018 – Dec 2021",
    year: 2018,
    description: [
      "Developed and maintained large-scale E-commerce platforms using .NET, C#, SQL Server, and modern JavaScript frameworks, improving site performance and customer experience.",
      "Built another E-commerce solution with PHP, Laravel, Angular, and React, leveraging Docker and Jenkins to streamline CI/CD and speed up deployments.",
      "Contributed to an Ad Tech project using React, Node.js, and Python, delivering real-time campaign insights through microservices and RESTful APIs.",
      "Optimized database performance with Microsoft T-SQL and MySQL query tuning, reducing response times for high-volume transactions by 25%.",
      "Helped decouple monoliths into microservices and introduced automated testing practices across teams.",
    ],
    skills: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: FaPython },
      { name: "SQL", icon: FaDatabase },
      { name: "Power BI", icon: SiPowerbi },
      { name: "AWS", icon: FaAws },
      { name: "Data Visualization", icon: FaChartBar },
    ],
    logo: "/logos/Nuvalence-logo.png",
  },
  {
    company: "Chewy",
    position: "Software Engineer",
    duration: "Nov 2012 – Nov 2018",
    year: 2012,
    description: [
      "Built and enhanced the Vet Care platform frontend with React, improving appointment scheduling, prescription management, and customer experience.",
      "Developed backend services for the platform using Node.js, Sequelize, PostgreSQL, and AWS (Lambda, S3) to handle secure storage and retrieval of pet health records.",
      "Optimized database queries and Sequelize ORM models to improve response times for high-volume prescription and appointment data.",
      "Implemented serverless workflows with AWS Lambda to scale data processing, reducing infrastructure overhead and improving reliability.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Technical Documentation", icon: FaChartBar },
      { name: "Client Communication", icon: FaBriefcase },
    ],
    logo: "/logos/Chewy-logo.png",
  },
];
