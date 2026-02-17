// Mock data for NeuroLearn platform

export const studentProfile = {
  name: "Alex Chen",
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
  { name: "Linear Algebra", mastery: 87, trend: "up", color: "primary" },
  { name: "Calculus III", mastery: 72, trend: "down", color: "secondary" },
  { name: "Data Structures", mastery: 94, trend: "up", color: "accent" },
  { name: "Thermodynamics", mastery: 45, trend: "down", color: "warning" },
  { name: "Organic Chemistry", mastery: 63, trend: "stable", color: "secondary" },
  { name: "Probability", mastery: 81, trend: "up", color: "primary" },
  { name: "Signal Processing", mastery: 38, trend: "down", color: "destructive" },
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
  rows: ["Linear Algebra", "Calculus", "Data Structures", "Physics", "Chemistry"],
  cols: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

export const skillDecayAlerts = [
  { topic: "Thermodynamics", retention: 42, daysUntilDecay: 2, urgency: "critical" as const },
  { topic: "Signal Processing", retention: 55, daysUntilDecay: 4, urgency: "warning" as const },
  { topic: "Organic Chemistry", retention: 68, daysUntilDecay: 7, urgency: "info" as const },
];

export const recommendedTopics = [
  { title: "Eigenvalues & Eigenvectors", reason: "Strengthen Linear Algebra mastery", difficulty: "Medium", estimatedTime: "25 min" },
  { title: "Heat Transfer Basics", reason: "Prevent Thermodynamics decay", difficulty: "Easy", estimatedTime: "15 min" },
  { title: "FFT Algorithms", reason: "Build Signal Processing foundation", difficulty: "Hard", estimatedTime: "40 min" },
  { title: "Reaction Mechanisms", reason: "Organic Chemistry review due", difficulty: "Medium", estimatedTime: "30 min" },
];

export const revisionSchedule = [
  { time: "9:00 AM", topic: "Thermodynamics - Heat Engines", type: "Micro-Revision", duration: "10 min" },
  { time: "11:30 AM", topic: "Signal Processing - Fourier", type: "Practice Quiz", duration: "15 min" },
  { time: "2:00 PM", topic: "Linear Algebra - Eigenvalues", type: "Deep Review", duration: "25 min" },
  { time: "4:30 PM", topic: "Organic Chemistry - Reactions", type: "Flashcard", duration: "10 min" },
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
    question: "What is the eigenvalue of the identity matrix?",
    options: ["0", "1", "-1", "Undefined"],
    correct: 1,
    difficulty: 2,
    topic: "Linear Algebra",
    explanation: "The identity matrix I has the property Ix = x for all vectors x, so λ = 1 is the only eigenvalue.",
  },
  {
    id: 2,
    question: "Which data structure uses LIFO principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    correct: 1,
    difficulty: 1,
    topic: "Data Structures",
    explanation: "A Stack follows Last-In-First-Out (LIFO) principle where the last element added is the first one removed.",
  },
  {
    id: 3,
    question: "The Fourier Transform converts a signal from:",
    options: ["Time to frequency domain", "Frequency to time domain", "Analog to digital", "Digital to analog"],
    correct: 0,
    difficulty: 3,
    topic: "Signal Processing",
    explanation: "The Fourier Transform decomposes a time-domain signal into its constituent frequencies.",
  },
  {
    id: 4,
    question: "In thermodynamics, entropy of an isolated system:",
    options: ["Decreases", "Stays constant", "Never decreases", "Equals zero"],
    correct: 2,
    difficulty: 2,
    topic: "Thermodynamics",
    explanation: "The Second Law of Thermodynamics states that the entropy of an isolated system never decreases over time.",
  },
  {
    id: 5,
    question: "The time complexity of binary search is:",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correct: 1,
    difficulty: 1,
    topic: "Data Structures",
    explanation: "Binary search halves the search space with each comparison, giving O(log n) complexity.",
  },
];

export const tutorConversation = [
  {
    role: "assistant" as const,
    content: "Hello Alex! 👋 I'm your AI Socratic Tutor. I see you've been working on Linear Algebra. What concept would you like to explore today?",
    sources: [],
  },
];

export const ragSources = [
  { title: "Linear Algebra and Its Applications", chapter: "Ch. 5: Eigenvalues", page: 312, relevance: 0.94 },
  { title: "Introduction to Algorithms", chapter: "Ch. 12: Binary Search Trees", page: 286, relevance: 0.87 },
  { title: "Signals and Systems", chapter: "Ch. 4: Fourier Analysis", page: 198, relevance: 0.91 },
];

export const classroomData = {
  totalStudents: 156,
  avgMastery: 72,
  atRisk: 23,
  topPerformers: 41,
  topicGaps: [
    { topic: "Thermodynamics", struggling: 67, total: 156 },
    { topic: "Signal Processing", struggling: 54, total: 156 },
    { topic: "Organic Chemistry", struggling: 48, total: 156 },
    { topic: "Calculus III", struggling: 38, total: 156 },
    { topic: "Probability", struggling: 22, total: 156 },
    { topic: "Linear Algebra", struggling: 18, total: 156 },
    { topic: "Data Structures", struggling: 12, total: 156 },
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
