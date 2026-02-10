type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Sreeram Vasisht | Portfolio",
    fullName: "sreeram",
    email: "sreeramvasisht@gmail.com",
  },
  hero: {
    name: "sreeram vasisht",
    p: ["I create interactive 3D visuals, intuitive user interfaces, and modern web applications as a passionate Frontend and UI/UX Developer."],
  },
  contact: {
  p: "Get in touch",
  h2: "Contact.",
  form: {
    name: {
      span: "Your Name",
      placeholder: "What's your name?",
    },
    email: { span: "Your Email", placeholder: "What's your email?" },
    message: {
      span: "Your Message",
      placeholder: "What do you want to say?",
    },
  },
},

sections: {
  about: {
    p: "Introduction",
    h2: "Overview.",
    content: `I'm a Computer Science undergraduate at NIT Andhra Pradesh 
    passionate about software development, AI/ML, cloud technologies, and 
    creating interactive 3D web experiences. I specialize in frontend and 
    UI/UX development using React, JavaScript, and modern web technologies. 
    I have experience building real-world applications like a hostel 
    management system serving 2500+ users and AI/ML projects such as early 
    action recognition. I enjoy solving real-world problems and building 
    efficient, scalable, and user-friendly solutions.`,
  },

  experience: {
    p: "What I have done so far",
    h2: "Experience.",
  },

  feedbacks: {
    p: "What others say",
    h2: "Testimonials.",
  },

  works: {
    p: "My work",
    h2: "Projects.",
    content: `These projects showcase my technical skills in software 
    development, frontend engineering, AI/ML, and cloud technologies. 
    They include real-world applications like a hostel management system 
    and AI-based early action recognition. Each project highlights my 
    ability to design user-friendly interfaces, develop scalable 
    applications, and implement innovative technical solutions.`,
  },
},
};
