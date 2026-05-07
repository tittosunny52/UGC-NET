import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Bookmark, CircleSlash, Send } from 'lucide-react';
import { useQuiz } from '../hooks/useQuiz';
import Timer from './Timer';
import QuestionNavigator from './QuestionNavigator';
import ResultDashboard from './ResultDashboard';

export default function QuizEngine() {
  const { 
    state, 
    hasStarted, 
    startQuiz, 
    selectQuestion, 
    answerQuestion, 
    clearResponse, 
    markForReview, 
    submitQuiz 
  } = useQuiz();

  if (!hasStarted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-2xl border border-slate-100 max-w-2xl w-full text-center"
        >
          <div className="w-20 h-20 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Send size={40} className="transform rotate-[-12deg]" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">UGC NET Mock Assessment</h1>
          <p className="text-slate-500 mb-10 text-lg leading-relaxed">
            Tourism Administration and Management (Paper II).<br/>
            Practice with high-stakes simulations.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-10 text-left">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] font-black uppercase text-slate-400 block mb-1">Time Limit</span>
              <span className="font-bold text-slate-700">180 Minutes</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] font-black uppercase text-slate-400 block mb-1">Questions</span>
              <span className="font-bold text-slate-700">10 MCQs</span>
            </div>
          </div>

          <button 
            onClick={startQuiz}
            className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold text-xl transition-all shadow-lg shadow-blue-200"
          >
            Start Mock Test
          </button>
        </motion.div>
      </div>
    );
  }

  if (state.isSubmitted) {
    return <ResultDashboard questions={state.questions} userAnswers={state.userAnswers} />;
  }

  const currentQuestion = state.questions[state.currentQuestionIndex];
  const userAnswer = state.userAnswers[currentQuestion.id];

  return (
    <div className="flex flex-col h-[calc(100vh-104px)]">
      {/* Test Instruction Bar */}
      <div className="bg-slate-100 border-b border-slate-200 px-6 py-2 flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-widest">
        <div className="flex gap-4">
          <span>Simulation: NTA 2.0</span>
          <span>Paper ID: TOUR-24-06</span>
        </div>
        <div className="flex gap-2">
          <span className="text-indigo-600">Marks: +2.0</span>
          <span className="text-red-400">Negative: -0.0</span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4 bg-slate-50">
        {/* Question Section */}
        <section className="flex-[7] flex flex-col bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-black uppercase tracking-tighter">Question No. {state.currentQuestionIndex + 1}</span>
            <div className="bg-white px-3 py-1 border border-slate-200 rounded text-[10px] font-bold text-slate-400">
               {currentQuestion.unit.toUpperCase()}
            </div>
          </div>
          
          <div className="p-10 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl space-y-8"
              >
                <p className="text-xl text-slate-800 font-medium leading-relaxed">
                  {currentQuestion.text}
                </p>
                
                <div className="space-y-4">
                  {currentQuestion.options.map((option) => (
                    <label 
                      key={option.id}
                      className={`
                        flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all duration-200
                        ${userAnswer === option.id 
                          ? 'border-emerald-500 bg-emerald-50 shadow-sm' 
                          : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}
                      `}
                    >
                      <input 
                        type="radio" 
                        name={`q-${currentQuestion.id}`}
                        checked={userAnswer === option.id}
                        onChange={() => answerQuestion(currentQuestion.id, option.id)}
                        className="w-5 h-5 accent-emerald-500 cursor-pointer"
                      />
                      <span className={`ml-4 text-lg transition-colors ${userAnswer === option.id ? 'font-bold text-emerald-900' : 'text-slate-700'}`}>
                        {option.text}
                      </span>
                    </label>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="p-4 bg-slate-50 border-t flex justify-between gap-4">
            <div className="flex gap-2">
              <button 
                onClick={() => markForReview(currentQuestion.id)}
                className="px-6 py-2 bg-white border border-slate-300 text-slate-600 rounded font-bold text-xs uppercase hover:bg-slate-100 transition-colors"
              >
                Mark for Review & Next
              </button>
              <button 
                onClick={() => clearResponse(currentQuestion.id)}
                className="px-6 py-2 bg-white border border-slate-300 text-slate-600 rounded font-bold text-xs uppercase hover:bg-slate-100 transition-colors"
              >
                Clear Response
              </button>
            </div>
            <div className="flex gap-3">
              <button 
                disabled={state.currentQuestionIndex === 0}
                onClick={() => selectQuestion(state.currentQuestionIndex - 1)}
                className="px-6 py-2 bg-white border border-slate-200 rounded text-slate-600 font-bold text-xs uppercase flex items-center gap-1 disabled:opacity-30"
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <button 
                onClick={() => selectQuestion(state.currentQuestionIndex + 1)}
                disabled={state.currentQuestionIndex === state.questions.length - 1}
                className="px-8 py-2 bg-[#1e3a8a] text-white rounded font-black text-xs uppercase hover:bg-blue-800 shadow-lg shadow-blue-100 transition-all disabled:opacity-30"
              >
                Save & Next
              </button>
            </div>
          </div>
        </section>

        {/* Sidebar Navigator & Strategy */}
        <aside className="hidden lg:flex flex-[3] flex-col gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[60%]">
            <QuestionNavigator 
              questionsCount={state.questions.length}
              currentQuestionIndex={state.currentQuestionIndex}
              status={state.status}
              questionIds={state.questions.map(q => q.id)}
              onSelect={selectQuestion}
            />
          </div>

          <div className="flex-1 bg-indigo-900 rounded-lg p-5 text-white flex flex-col justify-between shadow-xl shadow-indigo-100">
            <div>
              <h3 className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-widest">Syllabus Insights</h3>
              <p className="text-sm font-bold mb-4 italic text-indigo-100">{currentQuestion.unit}</p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-[9px] mb-1 uppercase font-bold tracking-tighter">
                    <span>Performance index</span>
                    <span>{Math.round((Object.keys(state.userAnswers).length / state.questions.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-400 h-full transition-all duration-1000"
                      style={{ width: `${(Object.keys(state.userAnswers).length / state.questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg text-[11px] leading-relaxed border border-white/5">
                  <span className="text-emerald-300 font-black uppercase block mb-1 tracking-tighter">Pro Tip</span>
                  Focus on {currentQuestion.unit.split(':')[0]} definitions. They have high weightage in the final examination based on last 5 years analysis.
                </div>
              </div>
            </div>
            
            <button 
              onClick={submitQuiz}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-indigo-950 font-black rounded uppercase tracking-widest text-xs shadow-lg transition-transform active:scale-95 mt-4"
            >
              Submit Entire Test
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
