// Mock data for NeuroLearn platform - Team Error 101

export const studentProfile = {
  name: "Shivam",
  level: 14,
  xp: 2840,
  xpToNext: 3200,
  streak: 12,
  totalStudyHours: 186,
  rank: "Neural Scholar",
  badges: [
    { id: 1, name: "First Synapse", icon: "⚡", unlocked: true },
    { id: 2, name: "Knowledge Weaver", icon: "🧬", unlocked: true },
    { id: 3, name: "Quiz Master", icon: "🏆", unlocked: true },
    { id: 4, name: "Streak Warrior", icon: "🔥", unlocked: true },
    { id: 5, name: "Deep Thinker", icon: "🧠", unlocked: false },
    { id: 6, name: "Mastery Architect", icon: "🏗️", unlocked: false },
  ],
};

export const knowledgeTopics = [
  { name: "Vector Calculus", mastery: 87, trend: "up", color: "primary" },
  { name: "Multivariable Calculus", mastery: 72, trend: "down", color: "secondary" },
  { name: "DSA in C", mastery: 94, trend: "up", color: "accent" },
  { name: "Thermodynamics", mastery: 45, trend: "down", color: "warning" },
  { name: "Jacobian Methods", mastery: 63, trend: "stable", color: "secondary" },
  { name: "Probability", mastery: 81, trend: "up", color: "primary" },
  { name: "Scalar Potentials", mastery: 38, trend: "down", color: "destructive" },
  { name: "Machine Learning", mastery: 76, trend: "up", color: "accent" },
];

export const heatmapData = [
  [0.9, 0.7, 0.4, 0.8, 0.6, 0.3, 0.5],
  [0.5, 0.8, 0.9, 0.6, 0.7, 0.4, 0.8],
  [0.3, 0.6, 0.7, 0.9, 0.5, 0.8, 0.6],
  [0.7, 0.4, 0.5, 0.3, 0.9, 0.6, 0.7],
  [0.8, 0.9, 0.6, 0.7, 0.4, 0.5, 0.9],
];

export const heatmapLabels = {
  rows: ["DSA in C", "Vector Calculus", "Multivariable", "Physics", "Chemistry"],
  cols: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

export const skillDecayAlerts = [
  { topic: "Multivariable Calculus", retention: 42, daysUntilDecay: 2, urgency: "critical" as const },
  { topic: "Scalar Potentials", retention: 55, daysUntilDecay: 4, urgency: "warning" as const },
  { topic: "Jacobian Methods", retention: 68, daysUntilDecay: 7, urgency: "info" as const },
];

export const recommendedTopics = [
  { title: "Irrotational Vector Fields", reason: "Strengthen Vector Calculus mastery", difficulty: "Medium", estimatedTime: "25 min" },
  { title: "Pointers & Structs", reason: "Prevent DSA in C decay", difficulty: "Easy", estimatedTime: "15 min" },
  { title: "Divergence & Curl", reason: "Build Calculus foundation", difficulty: "Hard", estimatedTime: "40 min" },
  { title: "Double Integrals", reason: "Multivariable review due", difficulty: "Medium", estimatedTime: "30 min" },
];

export const revisionSchedule = [
  { time: "9:00 AM", topic: "Vector Calculus - Divergence", type: "Micro-Revision", duration: "10 min" },
  { time: "11:30 AM", topic: "DSA in C - Linked Lists", type: "Practice Quiz", duration: "15 min" },
  { time: "2:00 PM", topic: "Jacobian Matrices", type: "Deep Review", duration: "25 min" },
  { time: "4:30 PM", topic: "Scalar Potential Functions", type: "Flashcard", duration: "10 min" },
];

export const knowledgeStateHistory = [
  { answer: 0, probabilities: [0.5, 0.5, 0.5, 0.5, 0.5] },
  { answer: 1, probabilities: [0.62, 0.53, 0.48, 0.51, 0.55] },
  { answer: 2, probabilities: [0.71, 0.58, 0.52, 0.49, 0.60] },
  { answer: 3, probabilities: [0.68, 0.63, 0.57, 0.53, 0.58] },
  { answer: 4, probabilities: [0.75, 0.69, 0.61, 0.58, 0.65] },
  { answer: 5, probabilities: [0.82, 0.74, 0.66, 0.62, 0.71] },
  { answer: 6, probabilities: [0.79, 0.78, 0.71, 0.67, 0.74] },
  { answer: 7, probabilities: [0.85, 0.82, 0.75, 0.71, 0.79] },
];

export const knowledgeStateLabels = [
  "Recall", "Application", "Analysis", "Synthesis", "Evaluation"
];

export const quizQuestions = [
  {
    id: 1,
    question: "If the curl of a vector field is zero everywhere, the field is considered to be:",
    options: ["Solenoidal", "Irrotational", "Harmonic", "Conservative"],
    correct: 1,
    difficulty: 2,
    topic: "Vector Calculus",
    explanation: "A vector field with zero curl is irrotational. This also implies it can be expressed as the gradient of a scalar potential function.",
  },
  {
    id: 2,
    question: "In C, which operator is used to access a struct member through a pointer?",
    options: [".", "*", "->", "&"],
    correct: 2,
    difficulty: 1,
    topic: "DSA in C",
    explanation: "The arrow operator (->) is used to access members of a structure or union using a pointer to that structure.",
  },
  {
    id: 3,
    question: "The Jacobian determinant is primarily used in multivariable calculus for:",
    options: ["Finding the divergence", "Change of variables in multiple integrals", "Calculating the dot product", "Finding the cross product"],
    correct: 1,
    difficulty: 3,
    topic: "Multivariable Calculus",
    explanation: "The Jacobian determinant represents the scaling factor when changing coordinates (variables) in multiple integrals.",
  },
  {
    id: 4,
    question: "Which data structure uses LIFO principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    correct: 1,
    difficulty: 1,
    topic: "DSA in C",
    explanation: "A Stack follows Last-In-First-Out (LIFO) principle where the last element added is the first one removed.",
  },
  {
    id: 5,
    question: "The time complexity of binary search is:",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correct: 1,
    difficulty: 1,
    topic: "DSA in C",
    explanation: "Binary search halves the search space with each comparison, giving O(log n) complexity.",
  },
];

export const tutorConversation = [
  {
    role: "assistant" as const,
    content: "Hello Shivam! 👋 I'm your AI Socratic Tutor. I see you've been working on Vector Calculus and Irrotational Fields. What concept would you like to explore today?",
    sources: [],
  },
];

export const ragSources = [
  { title: "Data Structures Using C", chapter: "Ch. 5: Pointers & Structs", page: 312, relevance: 0.94 },
  { title: "Advanced Engineering Mathematics", chapter: "Ch. 9: Vector Calculus", page: 286, relevance: 0.87 },
  { title: "Multivariable Calculus", chapter: "Ch. 14: The Jacobian", page: 198, relevance: 0.91 },
];

export const classroomData = {
  totalStudents: 156,
  avgMastery: 72,
  atRisk: 23,
  topPerformers: 41,
  topicGaps: [
    { topic: "Multivariable Calculus", struggling: 67, total: 156 },
    { topic: "Scalar Potentials", struggling: 54, total: 156 },
    { topic: "Jacobian Methods", struggling: 48, total: 156 },
    { topic: "Vector Calculus", struggling: 38, total: 156 },
    { topic: "Probability", struggling: 22, total: 156 },
    { topic: "DSA in C", struggling: 18, total: 156 },
    { topic: "Thermodynamics", struggling: 12, total: 156 },
    { topic: "Machine Learning", struggling: 31, total: 156 },
  ],
  predictedScores: [
    { name: "Section A", predicted: 78, actual: 75 },
    { name: "Section B", predicted: 65, actual: 68 },
    { name: "Section C", predicted: 82, actual: 80 },
    { name: "Section D", predicted: 71, actual: null },
    { name: "Section E", predicted: 59, actual: null },
  ],
  retentionCurve: Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    withRevision: Math.round(95 * Math.exp(-0.01 * i) + Math.random() * 3),
    withoutRevision: Math.round(95 * Math.exp(-0.05 * i) + Math.random() * 3),
  })),
};

export const forgettingCurveData = Array.from({ length: 14 }, (_, i) => ({
  day: i + 1,
  retention: Math.round(100 * Math.exp(-0.15 * i) + Math.random() * 5),
  withBoost: Math.round(100 * Math.exp(-0.05 * i) + Math.random() * 3),
}));

export const animatedStats = [
  { label: "Retention Accuracy", value: 94.7, suffix: "%" },
  { label: "AI Response Time", value: 0.3, suffix: "s" },
  { label: "Adaptive Precision", value: 97.2, suffix: "%" },
];

export const landingFeatures = [
  {
    title: "Deep Knowledge Tracing",
    description: "LSTM-powered models track your cognitive state in real-time, predicting exactly what you know and what you'll forget.",
    icon: "🧠",
  },
  {
    title: "RAG-Powered Tutoring",
    description: "AI tutor grounded in your actual textbooks using Retrieval-Augmented Generation for accurate, source-cited responses.",
    icon: "📚",
  },
  {
    title: "Dynamic Difficulty",
    description: "Quizzes that adapt in real-time to your performance, always keeping you in the optimal learning zone.",
    icon: "🎯",
  },
  {
    title: "Predictive Scheduling",
    description: "AI predicts when you'll forget concepts and automatically schedules micro-revisions before decay occurs.",
    icon: "⏰",
  },
  {
    title: "Gamified Mastery",
    description: "XP points, skill trees, and mastery badges turn learning into an engaging, goal-driven experience.",
    icon: "🏆",
  },
  {
    title: "Teacher Intelligence",
    description: "Classroom-wide analytics with knowledge gap detection and predictive exam scoring for educators.",
    icon: "📊",
  },
];