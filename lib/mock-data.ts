export const mockUser = {
  id: 'user-1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  level: 12,
  points: 3240,
  streak: 14,
}

export const mockTopics = [
{
id:'topic-1',
title:'Web Development Fundamentals',
category:'Web Development',
difficulty:'Beginner',
progress:65,
lessons:24,
completedLessons:15,
instructor:'Sarah Chen',
rating:4.8,
studentsEnrolled:2341,
description:'Master HTML, CSS, and JavaScript fundamentals.',
image:'/images/topics/webd.jpeg'
},

{
id:'topic-2',
title:'React Advanced Patterns',
category:'Web Development',
difficulty:'Advanced',
progress:42,
lessons:32,
completedLessons:13,
instructor:'Marcus Lee',
rating:4.9,
studentsEnrolled:1856,
description:'Advanced React hooks, performance and patterns.',
image:'/images/topics/react.jpeg'
},

{
id:'topic-3',
title:'Full Stack Development',
category:'Full Stack',
difficulty:'Intermediate',
progress:28,
lessons:48,
completedLessons:13,
instructor:'Emma Rodriguez',
rating:4.7,
studentsEnrolled:3124,
description:'Frontend + backend development with modern stacks.',
image:'/images/topics/fullstack.jpeg'
},

{
id:'topic-4',
title:'Data Structures & Algorithms',
category:'Computer Science',
difficulty:'Advanced',
progress:55,
lessons:36,
completedLessons:20,
instructor:'Dr. James Wilson',
rating:4.9,
studentsEnrolled:2567,
description:'Master algorithms and data structures.',
image:'/images/topics/dsa.jpeg'
},

{
id:'topic-5',
title:'Cloud Architecture with AWS',
category:'Cloud',
difficulty:'Intermediate',
progress:0,
lessons:28,
completedLessons:0,
instructor:'David Kim',
rating:4.8,
studentsEnrolled:1543,
description:'Scalable cloud architecture using AWS.',
image:'/images/topics/cloud.jpeg'
},

{
id:'topic-6',
title:'Machine Learning Basics',
category:'AI/ML',
difficulty:'Advanced',
progress:15,
lessons:40,
completedLessons:6,
instructor:'Dr. Priya Patel',
rating:4.6,
studentsEnrolled:1789,
description:'Intro to ML models and training.',
image:'/images/topics/machinelearning.jpeg'
},

{
id:'topic-7',
title:'TypeScript Mastery',
category:'Web Development',
difficulty:'Intermediate',
progress:0,
lessons:28,
completedLessons:0,
instructor:'Thomas Anderson',
rating:4.7,
studentsEnrolled:1234,
description:'Advanced TypeScript typing and generics.',
image:'/images/topics/typescript.jpeg'
},

{
id:'topic-8',
title:'Node.js Backend Development',
category:'Backend',
difficulty:'Intermediate',
progress:0,
lessons:32,
completedLessons:0,
instructor:'David Kim',
rating:4.8,
studentsEnrolled:1876,
description:'Build scalable APIs with Node.js.',
image:'/images/topics/nodejs.jpeg'
},

{
id:'topic-9',
title:'Database Design & SQL',
category:'Database',
difficulty:'Intermediate',
progress:0,
lessons:26,
completedLessons:0,
instructor:'Lisa Wang',
rating:4.9,
studentsEnrolled:2145,
description:'Relational databases and query optimization.',
image:'/images/topics/datadesign.jpeg'
},

{
id:'topic-10',
title:'DevOps & CI/CD',
category:'DevOps',
difficulty:'Advanced',
progress:0,
lessons:30,
completedLessons:0,
instructor:'Alex Martinez',
rating:4.6,
studentsEnrolled:987,
description:'Deployment pipelines with Docker and CI/CD.',
image:'/images/topics/devops.jpeg'
},

{
id:'topic-11',
title:'Mobile Development with React Native',
category:'Mobile',
difficulty:'Intermediate',
progress:0,
lessons:34,
completedLessons:0,
instructor:'Sofia Garcia',
rating:4.7,
studentsEnrolled:1654,
description:'Cross‑platform mobile apps with React Native.',
image:'/images/topics/mobile development.jpeg'
},

{
id:'topic-12',
title:'Web Performance Optimization',
category:'Web Development',
difficulty:'Advanced',
progress:0,
lessons:22,
completedLessons:0,
instructor:'Mark Johnson',
rating:4.8,
studentsEnrolled:1123,
description:'Optimize websites for speed and scalability.',
image:'/images/topics/web.jpeg'
}
]

export const mockProjects = [
{
id:'project-1',
title:'Build a Personal Portfolio',
category:'Web Development',
difficulty:'Beginner',
description:'Create a responsive portfolio website.',
estimatedHours:8,
status:'In Progress',
progress:60,
skills:['HTML','CSS','JavaScript'],
dueDate:'2024-04-15',
image:'/images/projects/personal portfolio.jpg'
},

{
id:'project-2',
title:'E-Commerce Platform',
category:'Full Stack',
difficulty:'Advanced',
description:'Complete e‑commerce platform.',
estimatedHours:40,
status:'Not Started',
progress:0,
skills:['React','Node.js','MongoDB'],
dueDate:'2024-05-20',
image:'/images/projects/chat application.jpeg'
},

{
id:'project-3',
title:'Chat Application',
category:'Full Stack',
difficulty:'Intermediate',
description:'Realtime chat app using WebSockets.',
estimatedHours:20,
status:'In Progress',
progress:45,
skills:['React','WebSocket','Node.js'],
dueDate:'2024-04-30',
image:'/images/projects/chat application.jpeg'
},

{
id:'project-4',
title:'Weather Dashboard',
category:'Web Development',
difficulty:'Intermediate',
description:'Weather dashboard using APIs.',
estimatedHours:12,
status:'Completed',
progress:100,
skills:['React','API','Charts'],
dueDate:'2024-03-15',
image:'/images/projects/weather.jpg'
},

{
id:'project-5',
title:'Todo Task Manager',
category:'Web Development',
difficulty:'Beginner',
description:'Productivity app for managing tasks.',
estimatedHours:10,
status:'Completed',
progress:100,
skills:['React','State Management'],
dueDate:'2024-03-10',
image:'/images/projects/todo.jpeg'
},

{
id:'project-6',
title:'AI Content Generator',
category:'AI/ML',
difficulty:'Advanced',
description:'AI powered text generator.',
estimatedHours:24,
status:'Not Started',
progress:0,
skills:['Python','OpenAI API'],
dueDate:'2024-06-01',
image:'/images/projects/ai content.jpg'
},

{
id:'project-7',
title:'Social Media Analytics Dashboard',
category:'Full Stack',
difficulty:'Advanced',
description:'Dashboard analyzing social media metrics.',
estimatedHours:35,
status:'Not Started',
progress:0,
skills:['React','D3.js','Node.js'],
dueDate:'2024-05-25',
image:'/images/projects/socialmedia.jpg'
},

{
id:'project-8',
title:'Mobile Fitness Tracker',
category:'Mobile',
difficulty:'Intermediate',
description:'Workout tracking mobile app.',
estimatedHours:28,
status:'In Progress',
progress:35,
skills:['React Native','Firebase'],
dueDate:'2024-05-10',
image:'/images/projects/mobile fitness.jpeg'
},

{
id:'project-9',
title:'Blog Platform with CMS',
category:'Full Stack',
difficulty:'Intermediate',
description:'Blogging platform with CMS.',
estimatedHours:22,
status:'Not Started',
progress:0,
skills:['Next.js','GraphQL'],
dueDate:'2024-05-15',
image:'/images/projects/blog platform.jpg'
},

{
id:'project-10',
title:'Video Streaming Platform',
category:'Full Stack',
difficulty:'Advanced',
description:'Video streaming service.',
estimatedHours:45,
status:'Not Started',
progress:0,
skills:['React','Node','AWS'],
dueDate:'2024-06-30',
image:'/images/projects/video.jpeg'
},

{
id:'project-11',
title:'ML Image Classifier',
category:'AI/ML',
difficulty:'Advanced',
description:'Image classifier with deep learning.',
estimatedHours:32,
status:'Not Started',
progress:0,
skills:['Python','TensorFlow'],
dueDate:'2024-06-15',
image:'/images/projects/machine learning image.jpg'
},

{
id:'project-12',
title:'Real-time Collaboration Editor',
category:'Full Stack',
difficulty:'Advanced',
description:'Google Docs style collaborative editor.',
estimatedHours:38,
status:'Not Started',
progress:0,
skills:['React','WebSocket','MongoDB'],
dueDate:'2024-06-20',
image:'/images/projects/real time collab.jpg'
}
]

export const mockAssessments = [
{
id:'assessment-1',
title:'HTML & CSS Fundamentals Quiz',
topicId:'topic-1',
totalQuestions:15,
completedQuestions:0,
passingScore:70,
difficulty:'Beginner',
timeLimit:30,
questions:Array.from({length:15},(_,i)=>({
id:`q-${i+1}`,
text:`HTML Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:1
}))
},

{
id:'assessment-2',
title:'JavaScript Advanced Concepts',
topicId:'topic-2',
totalQuestions:20,
completedQuestions:0,
passingScore:75,
difficulty:'Advanced',
timeLimit:45,
questions:Array.from({length:20},(_,i)=>({
id:`q-${i+1}`,
text:`JavaScript Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:0
}))
},

{
id:'assessment-3',
title:'React Hooks Mastery Test',
topicId:'topic-2',
totalQuestions:18,
completedQuestions:0,
passingScore:72,
difficulty:'Advanced',
timeLimit:40,
questions:Array.from({length:18},(_,i)=>({
id:`q-${i+1}`,
text:`React Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:0
}))
},

{
id:'assessment-4',
title:'TypeScript Type System Quiz',
topicId:'topic-7',
totalQuestions:16,
completedQuestions:0,
passingScore:70,
difficulty:'Intermediate',
timeLimit:35,
questions:Array.from({length:16},(_,i)=>({
id:`q-${i+1}`,
text:`TypeScript Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:0
}))
},

{
id:'assessment-5',
title:'Node.js Backend Fundamentals',
topicId:'topic-8',
totalQuestions:20,
completedQuestions:0,
passingScore:72,
difficulty:'Intermediate',
timeLimit:40,
questions:Array.from({length:20},(_,i)=>({
id:`q-${i+1}`,
text:`Node Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:3
}))
},

{
id:'assessment-6',
title:'SQL Database Design Exam',
topicId:'topic-9',
totalQuestions:18,
completedQuestions:0,
passingScore:75,
difficulty:'Intermediate',
timeLimit:45,
questions:Array.from({length:18},(_,i)=>({
id:`q-${i+1}`,
text:`SQL Question ${i+1}`,
options:['Option A','Option B','Option C','Option D'],
correctAnswer:2
}))
}
]

export const mockMentors = [
{
id:'mentor-1',
name:'Sarah Chen',
expertise:'Web Development & React',
bio:'Senior Full Stack Engineer with 8+ years experience.',
availability:'Weekdays 6-9 PM',
sessionPrice:45,
rating:4.9,
reviews:127,
image:'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
responseTime:'< 1 hour'
},

{
id:'mentor-2',
name:'Marcus Lee',
expertise:'Data Science & Python',
bio:'Machine Learning Specialist.',
availability:'Weekends',
sessionPrice:55,
rating:4.8,
reviews:94,
image:'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
responseTime:'2-4 hours'
},

{
id:'mentor-3',
name:'Emma Rodriguez',
expertise:'System Design & Architecture',
bio:'Principal Engineer with large scale systems experience.',
availability:'Weekdays',
sessionPrice:65,
rating:4.9,
reviews:156,
image:'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
responseTime:'<30 mins'
},

{
id:'mentor-4',
name:'James Wilson',
expertise:'Algorithms & Interview Prep',
bio:'Ex Google engineer helping students land top jobs.',
availability:'Weekdays',
sessionPrice:50,
rating:4.9,
reviews:203,
image:'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
responseTime:'1-2 hours'
}
]

export const mockSyllabusPDF = {
  filename: 'Computer Science Fundamentals.pdf',
  pages: 45,
  uploadedAt: new Date('2024-03-10'),
  extractedTopics: [
    'Algorithms',
    'Data Structures',
    'Complexity Analysis',
    'Graph Theory',
    'Dynamic Programming',
  ],
  suggestedCourses: [
    {
      courseId: 'topic-4',
      title: 'Data Structures & Algorithms',
      matchScore: 95,
    },
    {
      courseId: 'topic-1',
      title: 'Web Development Fundamentals',
      matchScore: 60,
    },
  ],
}

export const mockDashboardStats = {
  totalHours: 127,
  coursesInProgress: 3,
  coursesCompleted: 5,
  currentStreak: 14,
  weeklyPoints: 240,

  thisMonth: {
    lessonsCompleted: 18,
    hoursSpent: 32,
    assessmentsPassed: 2,
  },
}

export const mockNotifications = [
  {
    id: 'notif-1',
    title: 'Course Milestone Reached',
    message: 'Congratulations! You completed 50% of React Advanced Patterns.',
    type: 'achievement',
    timestamp: new Date(Date.now() - 5 * 60000),
    read: false,
    icon: 'Trophy',
  },

  {
    id: 'notif-2',
    title: 'New Mentor Available',
    message: 'Dr. Priya Patel is now available for mentorship sessions.',
    type: 'mentor',
    timestamp: new Date(Date.now() - 2 * 3600000),
    read: false,
    icon: 'Users',
  },

  {
    id: 'notif-3',
    title: 'Assessment Ready',
    message: 'You can now take the JavaScript Advanced Concepts assessment.',
    type: 'assessment',
    timestamp: new Date(Date.now() - 24 * 3600000),
    read: true,
    icon: 'CheckCircle2',
  },

  {
    id: 'notif-4',
    title: 'Trending Course Available',
    message: 'DevOps & CI/CD is now trending. Check it out!',
    type: 'trending',
    timestamp: new Date(Date.now() - 2 * 24 * 3600000),
    read: true,
    icon: 'TrendingUp',
  },

  {
    id: 'notif-5',
    title: 'Streak Milestone',
    message: 'Amazing! You have a 14-day learning streak.',
    type: 'achievement',
    timestamp: new Date(Date.now() - 3 * 24 * 3600000),
    read: true,
    icon: 'Flame',
  },
]
export const mockLeaderboard = [
  {
    id: 1,
    name: "Aarav Sharma",
    avatar: "/avatars/avatar1.png",
    points: 2450,
    streak: 12,
    rank: 1,
    change: 1
  },
  {
    id: 2,
    name: "Priya Verma",
    avatar: "/avatars/avatar1.png",
    points: 2310,
    streak: 9,
    rank: 2,
    change: -1
  },
  {
    id: 3,
    name: "Rohan Patel",
    avatar: "/avatars/avatar1.png",
    points: 2200,
    streak: 7,
    rank: 3,
    change: 2
  },
  {
    id: 4,
    name: "Neha Gupta",
    avatar: "/avatars/avatar1.png",
    points: 1980,
    streak: 5,
    rank: 4,
    change: 0
  },
  {
    id: 5,
    name: "Aditya Singh",
    avatar: "/avatars/avatar1.png",
    points: 1850,
    streak: 6,
    rank: 5,
    change: -2
  },
  {
    id: 6,
    name: "Sneha Kapoor",
    avatar: "/avatars/avatar1.png",
    points: 1700,
    streak: 4,
    rank: 6,
    change: 1
  },
  {
    id: 7,
    name: "Rahul Mehta",
    avatar: "/avatars/avatar1.png",
    points: 1600,
    streak: 3,
    rank: 7,
    change: -1
  },
  {
    id: 8,
    name: "Ananya Das",
    avatar: "/avatars/avatar1.png",
    points: 1500,
    streak: 2,
    rank: 8,
    change: 0
  }
];