import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Clock, Zap, Target, BookOpen, AlertTriangle, Calendar, ChevronRight, Trophy, Flame } from "lucide-react";
import { studentProfile, knowledgeTopics, heatmapData, heatmapLabels, skillDecayAlerts, recommendedTopics, revisionSchedule, forgettingCurveData } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const trendIcon = (t: string) => t === "up" ? <TrendingUp className="w-3 h-3 text-success" /> : t === "down" ? <TrendingDown className="w-3 h-3 text-destructive" /> : <Minus className="w-3 h-3 text-muted-foreground" />;

const getMasteryColor = (v: number) => {
  if (v >= 0.8) return "bg-primary/80";
  if (v >= 0.6) return "bg-primary/50";
  if (v >= 0.4) return "bg-warning/50";
  return "bg-destructive/50";
};

const Dashboard = () => {
  const xpPercent = (studentProfile.xp / studentProfile.xpToNext) * 100;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Welcome back, {studentProfile.name}</h1>
            <p className="text-muted-foreground mt-1">Your personalized learning overview</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="glass-card px-4 py-2 flex items-center gap-2">
              <Flame className="w-4 h-4 text-warning" />
              <span className="font-display font-semibold text-foreground">{studentProfile.streak} days</span>
            </div>
            <div className="glass-card px-4 py-2 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              <span className="font-display font-semibold text-foreground">Lvl {studentProfile.level}</span>
            </div>
          </div>
        </motion.div>

        {/* XP Bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">{studentProfile.rank}</span>
            <span className="text-xs text-muted-foreground">{studentProfile.xp} / {studentProfile.xpToNext} XP</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${xpPercent}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full rounded-full" style={{ background: "var(--gradient-primary)" }} />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Knowledge Mastery */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" /> Knowledge Mastery
              </h2>
              <div className="space-y-3">
                {knowledgeTopics.map((topic) => (
                  <div key={topic.name} className="flex items-center gap-3">
                    <span className="text-sm text-foreground w-36 truncate">{topic.name}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${topic.mastery}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full" style={{ background: topic.mastery > 70 ? "var(--gradient-accent)" : topic.mastery > 50 ? "var(--gradient-primary)" : "hsl(var(--destructive))" }} />
                    </div>
                    <span className="text-sm font-display font-semibold w-10 text-right text-foreground">{topic.mastery}%</span>
                    {trendIcon(topic.trend)}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Heatmap */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" /> Knowledge Mastery Heatmap
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left text-xs text-muted-foreground pb-2 w-32"></th>
                      {heatmapLabels.cols.map(c => <th key={c} className="text-center text-xs text-muted-foreground pb-2 px-1">{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {heatmapData.map((row, i) => (
                      <tr key={i}>
                        <td className="text-xs text-muted-foreground py-1 pr-2">{heatmapLabels.rows[i]}</td>
                        {row.map((val, j) => (
                          <td key={j} className="p-1">
                            <div className={`w-full h-8 rounded-md ${getMasteryColor(val)} flex items-center justify-center text-xs font-medium text-foreground`}>
                              {Math.round(val * 100)}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Forgetting Curve */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">Retention Probability Over Time</h2>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={forgettingCurveData}>
                  <defs>
                    <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(217 91% 60%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="boostGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(142 71% 45%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(142 71% 45%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "hsl(222 47% 8%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "8px", color: "hsl(210 40% 96%)" }} />
                  <Area type="monotone" dataKey="retention" stroke="hsl(217 91% 60%)" fill="url(#retGrad)" strokeWidth={2} name="Without revision" />
                  <Area type="monotone" dataKey="withBoost" stroke="hsl(142 71% 45%)" fill="url(#boostGrad)" strokeWidth={2} name="With NeuroLearn" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Badges */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-warning" /> Badges
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {studentProfile.badges.map(b => (
                  <div key={b.id} className={`text-center p-2 rounded-lg ${b.unlocked ? "glass-card" : "opacity-30"}`}>
                    <span className="text-2xl">{b.icon}</span>
                    <p className="text-xs text-muted-foreground mt-1">{b.name}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Skill Decay Alerts */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" /> Skill Decay Alerts
              </h2>
              <div className="space-y-3">
                {skillDecayAlerts.map(a => (
                  <div key={a.topic} className={`p-3 rounded-lg border ${a.urgency === "critical" ? "border-destructive/40 bg-destructive/5" : a.urgency === "warning" ? "border-warning/40 bg-warning/5" : "border-border"}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-foreground">{a.topic}</span>
                      <span className="text-xs text-muted-foreground">{a.daysUntilDecay}d left</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${a.retention}%`, background: a.urgency === "critical" ? "hsl(var(--destructive))" : "hsl(var(--warning))" }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recommended Topics */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-accent" /> AI Recommended
              </h2>
              <div className="space-y-3">
                {recommendedTopics.map(t => (
                  <div key={t.title} className="p-3 rounded-lg border border-border hover:border-primary/30 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{t.title}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{t.reason}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-0.5" />
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{t.difficulty}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t.estimatedTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Revision Schedule */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" /> Micro-Revision Schedule
              </h2>
              <div className="space-y-3">
                {revisionSchedule.map(r => (
                  <div key={r.time} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="text-xs font-display font-semibold text-primary w-16">{r.time}</div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{r.topic}</p>
                      <p className="text-xs text-muted-foreground">{r.type} · {r.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
