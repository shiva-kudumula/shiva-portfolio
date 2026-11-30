export const projects = [
  {
    id: 'crackint',
    title: 'CrackInt — AI Mock Interview Platform',
    featured: true,
    liveUrl: 'https://crack-int.vercel.app/',
    githubUrl: 'https://github.com/shiva-kudumula/CrackInt',
    technologies: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Gemini AI',
      'AssemblyAI',
    ],
    shortDescription:
      'An AI-powered mock interview platform that simulates technical interviews with role and difficulty selection, voice interaction, and AI-based evaluation.',
    fullDescription:
      'CrackInt is a full-stack AI-powered mock interview platform that simulates technical interviews using AI-generated questions, real-time speech transcription via AssemblyAI, and Gemini-based answer evaluation. Users can register, configure interviews by role and difficulty, answer questions using voice, and review scores, feedback, and interview history.',
    features: [
      'User registration and JWT authentication',
      'Interview setup by role, difficulty, and question count',
      'AI-generated interview questions using Gemini',
      'Real-time speech-to-text with AssemblyAI Streaming',
      'Text-to-speech for interview questions',
      'AI-based answer evaluation with scores and feedback',
      'Interview history stored in MongoDB',
    ],
    gradient: 'from-violet-600/20 via-blue-600/10 to-indigo-900/20',
    accent: 'violet',
  },
  {
    id: 'sai-ram',
    title: 'SRI SAI RAM Diagnostic Centre',
    featured: false,
    liveUrl: 'https://shiva-kudumula.github.io/sai-ram-diagnostic/',
    githubUrl: 'https://github.com/shiva-kudumula/sai-ram-diagnostic',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    shortDescription:
      'A responsive website for a diagnostic centre, presenting services and contact information through a clear, user-friendly interface.',
    fullDescription:
      'A responsive diagnostic centre website built with HTML, CSS, and JavaScript. Includes a home page, services section, contact information, and a mobile-friendly layout.',
    features: [
      'Home page with centre overview',
      'Services section',
      'Contact information',
      'Responsive design',
    ],
    gradient: 'from-emerald-600/15 via-teal-600/10 to-slate-900/20',
    accent: 'emerald',
  },
  {
    id: 'protodo',
    title: 'ProTodo',
    featured: false,
    liveUrl: 'https://shiva-kudumula.github.io/proTodo/',
    githubUrl: 'https://github.com/shiva-kudumula/proTodo',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    shortDescription:
      'A responsive task management web application for organizing daily tasks with local storage persistence.',
    fullDescription:
      'A responsive todo list web application built with HTML, CSS, JavaScript, and Bootstrap. Users can add tasks, mark them complete, delete tasks, and persist data using local storage.',
    features: [
      'Add new tasks',
      'Mark tasks as completed',
      'Delete tasks',
      'Local storage persistence',
      'Responsive user interface',
    ],
    gradient: 'from-blue-600/15 via-cyan-600/10 to-slate-900/20',
    accent: 'blue',
  },
];
