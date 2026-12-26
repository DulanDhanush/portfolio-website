export interface Experience {
  role: string;
  organization: string;
  period: string;
  description: string;
  responsibilities: string[];
  category: string;
}

export const experiences: Experience[] = [
  {
    role: "Batch Representative",
    organization: "NIBM – HND Software Engineering",
    period: "2026 – Present",
    description:
      "Representing the HND Software Engineering batch and helping coordinate communication and academic activities between students and lecturers.",
    responsibilities: [
      "Coordinate communication between students and academic staff.",
      "Assist with scheduling and organizing batch activities.",
      "Support students with academic announcements and coordination.",
    ],
    category: "Academic Leadership",
  },
  {
    role: "Public Relations & Marketing Director",
    organization: "Leo Club",
    period: "2026",
    description:
      "Contributing to club communication, public relations and marketing activities.",
    responsibilities: [
      "Support promotional and communication activities.",
      "Contribute to the club’s public presence.",
      "Assist with organizing and promoting club initiatives.",
    ],
    category: "Leadership",
  },
  {
    role: "Organizing Committee Member",
    organization: "IEEE NIBM Student Branch",
    period: "2026",
    description:
      "Participated in organizing and coordinating activities for IEEE NIBM events.",
    responsibilities: [
      "Supported VIP guest handling and event-day coordination at CodeGrid Summit 2026.",
      "Contributed to program and proctoring activities for IEEE Xtream 24-hour hackathon.",
      "Participated in IEEE community activities and initiatives.",
    ],
    category: "Technical Community",
  },
];
