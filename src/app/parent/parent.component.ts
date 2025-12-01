import { Component } from '@angular/core';

export const resumeData = [
  {
    section: "header",
    name: "Mia Wyatt",
    designation: "Dental Assistant | Patient Care | Organizational Skills | X-Ray Certification",
    contact: {
      email: "mw@myresume.com",
      linkedin: "linkedin.com",
      location: "Houston, Texas"
    }
  },

  {
    section: "summary",
    content: `With over 5 years of experience as a dental assistant, I bring a strong combination of technical proficiency, organizational skills, and patient-centered care. Skilled in preparing exam rooms, assisting with chairside procedures, maintaining sterilization standards, and supporting efficient office workflow. Experienced in oral surgery assistance, radiography, patient education, and electronic record management. Known for creating positive patient experiences through compassion, communication, and attention to detail.`
  },

  {
    section: "skills",
    items: [
      "CPR Certification",
      "X-ray Proficiency",
      "Patient Management Systems",
      "Dental Software (e.g., Dentrix)",
      "Infection Control Procedures",
      "Surgical Assistance"
    ]
  },

  {
    section: "experience",
    roles: [
      {
        title: "Dental Assistant",
        company: "Houston Dental Associates",
        location: "Houston, TX",
        dates: "2022 – Present",
        bullets: [
          "Assists in patient procedures, ensuring instruments are sterilized and organized.",
          "Manages digital X-rays and maintains accurate patient records.",
          "Provides compassionate chairside support, creating a comfortable patient experience.",
          "Improved scheduling efficiency, reducing patient wait times by 15%."
        ]
      },
      {
        title: "Oral Surgery Assistant",
        company: "Advanced Oral Surgery Center",
        location: "Houston, TX",
        dates: "2020 – 2022",
        bullets: [
          "Assisted with complex oral procedures and maintained sterile surgical environments.",
          "Delivered post-operative care instructions to support recovery.",
          "Coordinated surgery schedules and prepared treatment rooms."
        ]
      },
      {
        title: "Dental Hygiene Technician",
        company: "Healthy Smiles Clinic",
        location: "Houston, TX",
        dates: "2018 – 2020",
        bullets: [
          "Supported hygienists with exams and cleanings.",
          "Handled X-rays, sterilization, and clinical inventory.",
          "Educated patients on dental hygiene practices."
        ]
      }
    ]
  },

  {
    section: "education",
    degree: "Associate of Applied Science in Dental Assisting",
    institution: "Houston Community College",
    location: "Houston, TX",
    year: "2018"
  },

  {
    section: "keyAchievements",
    items: [
      {
        title: "Improved Patient Flow",
        description: "Redesigned intake processes, reducing wait times by 15%."
      },
      {
        title: "Staff Training & Development",
        description: "Created onboarding materials that improved efficiency and quality."
      },
      {
        title: "Enhanced Patient Education",
        description: "Developed resources that increased post-procedure compliance."
      },
      {
        title: "Recognition for Excellence",
        description: "Consistently acknowledged for outstanding patient care and teamwork."
      }
    ]
  },

  {
    section: "interests",
    items: [
      "Oral Health Advocacy",
      "Patient Care",
      "Continuous Learning in Dentistry"
    ]
  },

  {
    section: "training",
    items: [
      "Radiology Certification Course",
      "Infection Control in the Dental Office",
      "Dental Software & Management Systems Training"
    ]
  }
];

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss'
})
export class ParentComponent {
  resume = resumeData;
  header = this.resume.find(x => x.section === "header");
  summary = resumeData.find(x => x.section === "summary") ;
  content : string  = this.summary?.content || "";
  skills = this.resume.find(x => x.section === "skills");
  skillItem = this.skills?.items;
  experience = this.resume.find(x=>x.section === "experience");
  roles = this.experience?.roles;
  achievement = this.resume.find(x => x.section === "keyAchievements");
  achItem = this.achievement?.items;
  interest = this.resume.find(x => x.section === "interests");
  interestItem = this.interest?.items;
}
