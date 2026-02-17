import { motion } from "framer-motion";
import { Users, AlertTriangle, TrendingUp, Award, BarChart3, Brain } from "lucide-react";
import { classroomData } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend, AreaChart, Area } from "recharts";

const TeacherAnalytics = () => {
  const gapData = classroomData.topicGaps.map(t => ({
    topic: t.topic,
    struggling: Math.round((t.struggling / t.total) * 100),
    proficient: 100 - Math.round((t.struggling / t.total) * 100),
  })).sort((a, b) => b.struggling - a.struggling);

  const tooltipStyle = { background: "hsl(222 47% 8%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "8px", color: "hsl(210 40% 96%)", fontSize: 12 };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary" /> Teacher Analytics Panel
          </h1>
          <p className="text-muted-foreground mt-1">Classroom intelligence powered by predictive AI</p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Students", value: classroomData.totalStudents, icon: Users, color: "text-primary" },
            { label: "Avg Mastery", value: `${classroomData.avgMastery}%`, icon: TrendingUp, color: "text-accent" },
            { label: "At Risk", value: classroomData.atRisk, icon: AlertTriangle, color: "text-destructive" },
            { label: "Top Performers", value: classroomData.topPerformers, icon: Award, color: "text-success" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5">
              <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
              <div className="font-display text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Knowledge Gaps */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" /> Knowledge Gap Analysis
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gapData} layout="vertical">
                <XAxis type="number" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <YAxis type="category" dataKey="topic" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} width={120} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="struggling" fill="hsl(0 84% 60%)" radius={[0, 4, 4, 0]} name="% Struggling" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Predicted Scores */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-secondary" /> Predictive Exam Scoring
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={classroomData.predictedScores}>
                <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="predicted" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name="AI Predicted" />
                <Bar dataKey="actual" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} name="Actual" />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-muted-foreground mt-2">* Sections D & E: exams pending — showing predictions only</p>
          </motion.div>

          {/* Retention Prediction */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6 lg:col-span-2">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" /> Retention Prediction (LSTM Simulation)
            </h2>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={classroomData.retentionCurve}>
                <defs>
                  <linearGradient id="withRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(142 71% 45%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(142 71% 45%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="withoutRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(0 84% 60%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(0 84% 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: "Days", position: "bottom", fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} label={{ value: "Retention %", angle: -90, position: "insideLeft", fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Area type="monotone" dataKey="withRevision" stroke="hsl(142 71% 45%)" fill="url(#withRevGrad)" strokeWidth={2} name="With NeuroLearn" />
                <Area type="monotone" dataKey="withoutRevision" stroke="hsl(0 84% 60%)" fill="url(#withoutRevGrad)" strokeWidth={2} name="Without Revision" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TeacherAnalytics;
