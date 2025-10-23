export type IFaq =  {
  id: string;
  title: string;
  desc: string;
  isShow?: boolean;
}

const faq_data: IFaq[] = [
  {
    id: "One",
    title: "What is Web TekSchool?",
    desc: "Web TekSchool is a full-stack development program covering front-end and back-end technologies like HTML, CSS, JavaScript, React, and Node.js, preparing you for a career in web development.",
    isShow: true,
  },
  {
    id: "Two",
    title: "Who can enroll in Web TekSchool?",
    desc: "Anyone interested in web development, from beginners to professionals looking to upskill, can join Web TekSchool.",
  },
  {
    id: "Three",
    title: "Do I need prior coding experience for AI TekSchool?",
    desc: "Basic programming knowledge is helpful but not required—we start with fundamentals and move to advanced AI concepts.",
  },
  {
    id: "Four",
    title: "What kind of projects will I work on?",
    desc: "You’ll work on real-world AI projects like chatbots, recommendation systems, fraud detection models, and image recognition.",
  },
  {
    id: "Five",
    title: "How does Campus TekSchool benefit students?",
    desc: "Students gain industry-ready skills, expert mentorship, internships, and certifications, boosting their career prospects.",
  },
];


export default faq_data;