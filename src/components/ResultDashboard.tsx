import { motion } from 'motion/react';
import { CheckCircle2, XCircle, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { Question } from '../types/quiz';

interface ResultDashboardProps {
  questions: Question[];
  userAnswers: Record<string, string>;
}

export default function ResultDashboard({ questions, userAnswers }: ResultDashboardProps) {
  const correctCount = questions.filter(q => userAnswers[q.id] === q.correctOptionId).length;
  const totalCount = questions.length;
  const scorePercentage = (correctCount / totalCount) * 100;

  // Unit breakdown
  const unitStats = questions.reduce((acc, q) => {
    if (!acc[q.unit]) acc[q.unit] = { total: 0, correct: 0 };
    acc[q.unit].total += 1;
    if (userAnswers[q.id] === q.correctOptionId) acc[q.unit].correct += 1;
    return acc;
  }, {} as Record<string, { total: number; correct: number }>);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Summary Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="bg-[#1e3a8a] px-8 py-12 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Final Score Report</h2>
            <p className="text-blue-200/60 uppercase tracking-widest text-[10px] font-black">UGC NET June 2024 Simulation</p>
            <div className="mt-10 flex justify-center items-center gap-12">
              <div className="text-center">
                <p className="text-6xl font-black text-emerald-400">{correctCount}</p>
                <p className="text-[10px] uppercase font-black opacity-50 mt-1 tracking-widest">Correct</p>
              </div>
              <div className="w-px h-16 bg-white/20" />
              <div className="text-center">
                <p className="text-6xl font-black text-white">{scorePercentage}%</p>
                <p className="text-[10px] uppercase font-black opacity-50 mt-1 tracking-widest">Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-6">
              <TrendingUp size={14} className="text-indigo-600" />
              Syllabus Coverage
            </h3>
            <div className="space-y-6">
              {Object.entries(unitStats).map(([unit, stats]) => {
                const perc = (stats.correct / stats.total) * 100;
                return (
                  <div key={unit} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-tighter">
                      <span className="truncate max-w-[220px]">{unit}</span>
                      <span className={perc >= 70 ? 'text-emerald-600' : 'text-indigo-600'}>{stats.correct}/{stats.total}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${perc}%` }}
                        className={`h-full transition-all duration-1000 ${perc >= 70 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-[#1e3a8a]'}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col justify-center">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <AlertCircle size={14} className="text-amber-500" />
              Strategy Guidance
            </h3>
            <p className="text-slate-700 text-sm font-medium leading-relaxed mb-6 italic">
              {scorePercentage >= 80 
                ? "Outstanding performance. Your command over Tourism Geography and Marketing Units is exemplary. Maintain this level of precision for the actual NTA exam."
                : scorePercentage >= 50
                ? "Solid baseline established. Focus on higher-weightage units like Unit V (Tour Operations) where your score shows slight deviation from target."
                : "Significant concept review required. Your performance in Unit III and Unit VI suggests a need for fundamental revision of IATA and Marketing 7Ps."}
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(unitStats).filter(([_, s]) => s.correct / s.total < 0.6).map(([unit]) => (
                <span key={unit} className="px-3 py-1 bg-red-100 text-red-700 text-[9px] font-black uppercase rounded-full leading-none">
                  Weakness: {unit.split(':')[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Answer Key */}
      <div className="space-y-6">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2 text-center">
          In-Depth Response Analysis
        </h3>
        {questions.map((q, idx) => {
          const isCorrect = userAnswers[q.id] === q.correctOptionId;
          const userAnswerText = q.options.find(o => o.id === userAnswers[q.id])?.text || 'No Answer Provided';
          const correctOptionText = q.options.find(o => o.id === q.correctOptionId)?.text;

          return (
            <motion.div 
              key={q.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border-l-[6px] bg-white shadow-lg transition-all
                ${isCorrect ? 'border-emerald-500' : 'border-red-500'}
              `}
            >
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Question {idx + 1}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{q.unit}</span>
                </div>
                {isCorrect 
                  ? <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Correct</div> 
                  : <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Incorrect</div>
                }
              </div>
              <p className="text-slate-800 font-bold text-lg leading-relaxed mb-8">{q.text}</p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className={`p-5 rounded-xl border flex flex-col gap-2 ${isCorrect ? 'bg-emerald-50/50 border-emerald-100' : 'bg-red-50/50 border-red-100'}`}>
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">Your Response</span>
                  <span className={`font-bold italic ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>{userAnswerText}</span>
                </div>
                {!isCorrect && (
                  <div className="p-5 rounded-xl border border-indigo-100 bg-indigo-50/30 flex flex-col gap-2">
                    <span className="text-[9px] font-black uppercase text-indigo-400 tracking-tighter">Correct Solution</span>
                    <span className="font-bold text-[#1e3a8a]">{correctOptionText}</span>
                  </div>
                )}
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl">
                <h4 className="text-slate-400 font-black mb-2 flex items-center gap-2 text-[10px] uppercase tracking-widest">
                  <Info size={12} className="text-indigo-600" /> Explanation
                </h4>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">{q.explanation}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
