// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Temporary mock data
 * (Later replace this with real backend API)
 */
const skillGapByRole = {
  "Frontend Developer": {
    matchedSkills: ["HTML", "CSS", "JavaScript", "React"],
    missingSkills: ["TypeScript", "Next.js", "Testing"],
  },
  "Backend Developer": {
    matchedSkills: ["Java", "Spring Boot", "REST API"],
    missingSkills: ["Microservices", "Docker", "Kafka"],
  },
  "DevOps Engineer": {
    matchedSkills: ["Linux", "Git", "AWS Basics"],
    missingSkills: ["Docker", "Kubernetes", "CI/CD"],
  },
};

export const fetchSkillGap = async (role) => {
  const DATA = {
    "Frontend Developer": {
      matchedSkills: ["HTML", "CSS", "JavaScript", "React"],
      missingSkills: ["TypeScript", "Testing", "Accessibility"],
    },
    "Backend Developer": {
      matchedSkills: ["Java", "Spring Boot", "REST API"],
      missingSkills: ["Docker", "Kafka", "Microservices"],
    },
    "DevOps Engineer": {
      matchedSkills: ["Linux", "Git", "CI/CD"],
      missingSkills: ["Kubernetes", "Terraform", "AWS"],
    },
  };

  const roleData = DATA[role];

  const matchPercentage = Math.round(
    (roleData.matchedSkills.length /
      (roleData.matchedSkills.length + roleData.missingSkills.length)) *
      100
  );

  return {
    matchPercentage,
    matchedSkills: roleData.matchedSkills,
    missingSkills: roleData.missingSkills,
  };
};













/**
 * Fetch skill gap based on role
 */
// export const fetchSkillGap = async (role) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const data = skillGapByRole[role];

//       const totalSkills =
//         data.matchedSkills.length + data.missingSkills.length;

//       resolve({
//         matchedSkills: data.matchedSkills,
//         missingSkills: data.missingSkills,
//         matchPercentage: Math.round(
//           (data.matchedSkills.length / totalSkills) * 100
//         ),
//       });
//     }, 600); // simulate API delay
//   });
// };

// export default api;
