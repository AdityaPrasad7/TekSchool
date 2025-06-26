import { IProject } from '../types/project-d-t';

const project_data:IProject[] = [
  {
    id:1,
    title:'1. Train Fundamentals',
    body_title:'Learn the fundamentals',
    body_desc:'Consultants specializing in strategy support organizations in achieving competitive excellence through deliberate.',
    body_icons: [
      '/assets/img/coursesflow/html.png',
      '/assets/img/coursesflow/css.png',
      '/assets/img/coursesflow/python.png',
      '/assets/img/coursesflow/sql.png',
    ],
    body_duration:"2 Months",
    body_timing:"3 days a week",
    body_subtitle:'Learn & Build',
    body_lists:[
      "Master core concepts through practical learning.",
    "Apply your knowledge by working on real projects.",
    "Develop confidence in building and deploying applications."
    ],
    bg_img:'/assets/img/media/fundamentalsweb.png',
    video_id:'aXFSJTjVjw0',
    isShow:true,
    parent:'accordionOne',
    page:'home'
  },
  {
    id:2,
    title:'2. Build Your First Web Application',
    body_title:'Approach',
        body_icons: [
      '/assets/img/icons/react.png',
      '/assets/img/icons/mongodb.png',
      '/assets/img/icons/nodejs.png',
      '/assets/img/icons/express.png',
    ],
    body_desc:'Consultants specializing in strategy support organizations in achieving competitive excellence through deliberate.',
    body_subtitle:'Master MERN stack',
    body_duration:"2 Months",
    body_timing:"3 days a week",
    body_lists: [
      'Set up React with Tailwind CSS.',
      'Build a Node.js & Express backend.',
      'Design a MongoDB schema.',
      'Develop a full-stack application with authentication.',
      'Build 5 mini projects for hands-on practice.'
    ],
    bg_img:'/assets/img/media/designWebsite.png',
    video_id:'DPjYyCcw4Po',
    parent:'accordionOne',
    page:'home'
  },
  {
  id: 3,
  title: '3. Practice, Work, Get Certified, Get a Job',
  body_title: 'Approach',
  body_desc: 'Enhance your skills with hands-on practice, build projects, earn certifications, and step into the industry with confidence.',
  body_icons: [
    '/assets/img/icons/project.png',
    '/assets/img/icons/certified.png',
    '/assets/img/icons/internship.png',
    '/assets/img/icons/working.png',
  ],
  body_duration: "2 Months",
  body_timing: "3 days a week",
  body_subtitle: 'Your Journey',
  body_lists: [
    'Work on real-world MERN projects.',
    'Develop a strong problem-solving mindset.',
    'Earn certifications to showcase expertise.',
    'Contribute to open-source and freelance work.',
    'Prepare for technical interviews and job applications.',
  ],
  bg_img: '/assets/img/media/getajob.jpg',
  video_id: 'aXFSJTjVjw0',
  parent: 'accordionOne',
  page: 'home'
}

]

const project_data1: IProject[] = [
  {
    id: 1,
    title: "1. Artificial Intelligence Fundamentals",
    body_title: "Learn the Foundations",
    body_desc:
      "Gain a strong understanding of Artificial Intelligence fundamentals, covering machine learning, deep learning, and data science.",
    body_icons: [
      "/assets/img/icons/python.png",
      "/assets/img/icons/numpy.png",
      "/assets/img/icons/pandas.png",
    ],
    body_duration: "2 Months",
    body_timing: "3 days a week",
    body_subtitle: "Learn & Build",
    body_lists: [
      "Master AI concepts and algorithms.",
      "Get hands-on with Python, NumPy, and Pandas.",
      "Develop and train machine learning models.",
    ],
    bg_img: "/assets/img/media/fundamentalsai.jpg",
    video_id: "aXFSJTjVjw0",
    isShow: true,
    parent: "accordionOne",
    page: "home",
  },
  {
    id: 2,
    title: "2. Build Artificial Intelligence Applications",
    body_title: "Hands-on AI Development",
    body_desc:
      "Develop AI-powered applications using advanced deep learning models and frameworks like TensorFlow and PyTorch.",
    body_icons: [
      "/assets/img/icons/tensorflow.png",
      "/assets/img/icons/pytorch.png",
      "/assets/img/icons/aimodel.png",
    ],
    body_subtitle: "Master AI Model Building",
    body_duration: "2 Months",
    body_timing: "3 days a week",
    body_lists: [
      "Train deep learning models using TensorFlow & PyTorch.",
      "Work on NLP, computer vision, and reinforcement learning.",
      "Deploy AI models using cloud services.",
      "Build 5 real-world AI projects.",
    ],
    bg_img: "/assets/img/media/aiapplication.png",
    video_id: "DPjYyCcw4Po",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
  {
    id: 3,
    title: "3. Artificial Intelligence Career Path: Get Certified & Get Hired",
    body_title: "Your AI Journey",
    body_desc:
      "Gain industry experience, earn AI certifications, and land a job in AI, data science, or machine learning engineering.",
    body_icons: [
    '/assets/img/icons/project.png',
    '/assets/img/icons/certified.png',
    '/assets/img/icons/internship.png',
    '/assets/img/icons/working.png',
    ],
    body_duration: "2 Months",
    body_timing: "3 days a week",
    body_subtitle: "Become an AI Professional",
    body_lists: [
      "Work on real-world AI projects.",
      "Earn AI and machine learning certifications.",
      "Contribute to AI research and open-source projects.",
      "Prepare for AI job interviews with mock tests.",
      "Receive career guidance for AI job opportunities.",
    ],
    bg_img: "/assets/img/media/getajob.jpg",
    video_id: "aXFSJTjVjw0",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
];

export { project_data, project_data1 };
