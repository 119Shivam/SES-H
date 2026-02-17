import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, CheckCircle, XCircle, ChevronRight, Gauge, BarChart3, Zap } from "lucide-react";
import { quizQuestions, knowledgeStateHistory, knowledgeStateLabels } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const difficultyLabel = (d: number) => d === 1 ? "Easy" : d === 2 ? "Medium" : "Hard";
const difficultyColor = (d: number) => d === 1 ? "text-success" : d === 2 ? "text-warning" : "text-destructive";

const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<boolean[]>([]);
  const [difficulty, setDifficulty] = useState(2);
  const [attention, setAttention] = useState(85);
  const [knowledgeState, setKnowledgeState] = useState(knowledgeStateHistory.slice(0, 1));
  const [quizDone, setQuizDone] = useState(false);

  const question = quizQuestions[currentQ];

  const handleAnswer = useCallback((idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === question.correct;
    if (correct) setScore(s => s + 1);
    setHistory(h => [...h, correct]);

    // Update knowledge state
    const nextIdx = Math.min(knowledgeState.length, knowledgeStateHistory.length - 1);
    setKnowledgeState(prev => [...prev, knowledgeStateHistory[nextIdx]]);

    // Simulate DDA
    if (correct) {
      setDifficulty(d => Math.min(3, d + 0.5));
      setAttention(a => Math.min(100, a + 3));
    } else {
      setDifficulty(d => Math.max(1, d - 0.5));
      setAttention(a => Math.max(30, a - 8));
    }
  }, [answered, question, knowledgeState]);

  const nextQuestion = () => {
    if (currentQ >= quizQuestions.length - 1) {
      setQuizDone(true);
      return;
    }
    setCurrentQ(q => q + 1);
    setSelected(null);
    setAnswered(false);
  };

  const chartData = knowledgeState.map((ks, i) => {
    const obj: any = { question: `Q${i}` };
    knowledgeStateLabels.forEach((label, j) => {
      obj[label] = Math.round(ks.probabilities[j] * 100);
    });
    return obj;
  });

  const lineColors = ["hsl(217 91% 60%)", "hsl(263 70% 50%)", "hsl(199 89% 48%)", "hsl(142 71% 45%)", "hsl(38 92% 50%)"];

  if (quizDone) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-2">Quiz Complete!</h2>
            <p className="text-muted-foreground mb-6">Score: {score}/{quizQuestions.length}</p>
            <div className="glass-card p-6 mb-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Knowledge State Evolution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <XAxis dataKey="question" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "hsl(222 47% 8%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "8px", color: "hsl(210 40% 96%)" }} />
                  <Legend />
                  {knowledgeStateLabels.map((label, i) => (
                    <Line key={label} type="monotone" dataKey={label} stroke={lineColors[i]} strokeWidth={2} dot={{ r: 3 }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <button onClick={() => { setCurrentQ(0); setSelected(null); setAnswered(false); setScore(0); setHistory([]); setDifficulty(2); setAttention(85); setKnowledgeState(knowledgeStateHistory.slice(0, 1)); setQuizDone(false); }} className="px-6 py-3 rounded-xl font-display font-semibold text-primary-foreground hover:scale-105 transition-transform" style={{ background: "var(--gradient-primary)" }}>
              Retry Quiz
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" /> Adaptive Quiz Engine
          </h1>
          <p className="text-sm text-muted-foreground">Questions adapt in real-time based on your performance</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quiz area */}
          <div className="lg:col-span-2">
            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="glass-card p-4 text-center">
                <Gauge className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="font-display text-xl font-bold text-foreground">{Math.round(difficulty * 33)}%</div>
                <div className="text-xs text-muted-foreground">Difficulty</div>
              </div>
              <div className="glass-card p-4 text-center">
                <BarChart3 className="w-5 h-5 text-accent mx-auto mb-1" />
                <div className="font-display text-xl font-bold text-foreground">{score}/{history.length}</div>
                <div className="text-xs text-muted-foreground">Score</div>
              </div>
              <div className="glass-card p-4 text-center">
                <Zap className="w-5 h-5 text-warning mx-auto mb-1" />
                <div className="font-display text-xl font-bold text-foreground">{attention}%</div>
                <div className="text-xs text-muted-foreground">Attention</div>
              </div>
            </div>

            {/* Progress */}
            <div className="flex gap-1.5 mb-6">
              {quizQuestions.map((_, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${i < history.length ? (history[i] ? "bg-success" : "bg-destructive") : i === currentQ ? "bg-primary animate-pulse" : "bg-muted"}`} />
              ))}
            </div>

            {/* Question card */}
            <AnimatePresence mode="wait">
              <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs text-muted-foreground">Question {currentQ + 1} of {quizQuestions.length}</span>
                  <span className={`text-xs font-medium ${difficultyColor(question.difficulty)}`}>{difficultyLabel(question.difficulty)}</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-foreground mb-2">{question.question}</h2>
                <p className="text-xs text-muted-foreground mb-6">{question.topic}</p>

                <div className="space-y-3">
                  {question.options.map((opt, i) => {
                    let cls = "border-border hover:border-primary/40 cursor-pointer";
                    if (answered) {
                      if (i === question.correct) cls = "border-success/60 bg-success/10";
                      else if (i === selected) cls = "border-destructive/60 bg-destructive/10";
                      else cls = "border-border opacity-50";
                    }
                    return (
                      <motion.button
                        key={i}
                        whileHover={!answered ? { scale: 1.01 } : {}}
                        onClick={() => handleAnswer(i)}
                        disabled={answered}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${cls}`}
                      >
                        <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-display font-semibold text-foreground">{String.fromCharCode(65 + i)}</span>
                        <span className="text-sm text-foreground">{opt}</span>
                        {answered && i === question.correct && <CheckCircle className="w-5 h-5 text-success ml-auto" />}
                        {answered && i === selected && i !== question.correct && <XCircle className="w-5 h-5 text-destructive ml-auto" />}
                      </motion.button>
                    );
                  })}
                </div>

                {answered && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                    <div className="p-4 rounded-lg border border-border bg-muted/20 mb-4">
                      <p className="text-sm text-foreground">{question.explanation}</p>
                    </div>
                    <button onClick={nextQuestion} className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-display font-semibold text-primary-foreground hover:scale-105 transition-transform" style={{ background: "var(--gradient-primary)" }}>
                      {currentQ >= quizQuestions.length - 1 ? "Finish Quiz" : "Next Question"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Knowledge State Graph */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Knowledge State Probability</h3>
              <p className="text-xs text-muted-foreground mb-4">Real-time DKT simulation — updates after each answer</p>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData}>
                  <XAxis dataKey="question" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "hsl(222 47% 8%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "8px", color: "hsl(210 40% 96%)", fontSize: 12 }} />
                  {knowledgeStateLabels.map((label, i) => (
                    <Line key={label} type="monotone" dataKey={label} stroke={lineColors[i]} strokeWidth={2} dot={{ r: 2 }} animationDuration={500} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-2 mt-3">
                {knowledgeStateLabels.map((label, i) => (
                  <span key={label} className="text-xs flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: lineColors[i] }} />
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Answer History */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Answer History</h3>
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground">Start answering to see results</p>
              ) : (
                <div className="flex gap-2 flex-wrap">
                  {history.map((correct, i) => (
                    <div key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-display font-semibold ${correct ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"}`}>
                      Q{i + 1}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Attention Meter */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Live Attention Score</h3>
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(217 33% 17%)" strokeWidth="8" />
                  <motion.circle cx="50" cy="50" r="42" fill="none" stroke={attention > 70 ? "hsl(142 71% 45%)" : attention > 40 ? "hsl(38 92% 50%)" : "hsl(0 84% 60%)"} strokeWidth="8" strokeLinecap="round" strokeDasharray={264} initial={{ strokeDashoffset: 264 }} animate={{ strokeDashoffset: 264 - (264 * attention) / 100 }} transition={{ duration: 0.5 }} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-2xl font-bold text-foreground">{attention}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
