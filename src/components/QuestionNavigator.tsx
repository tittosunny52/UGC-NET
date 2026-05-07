import { LucideIcon } from 'lucide-react';

interface StatusLegendProps {
  label: string;
  count: number;
  colorClass: string;
  shapeClass?: string;
}

const StatusLegend = ({ label, count, colorClass, borderClass = "" }: { label: string, count: number, colorClass: string, borderClass?: string }) => (
  <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-500">
    <div className={`w-3 h-3 ${colorClass} rounded ${borderClass}`}></div>
    <span className="flex-1">{label}</span>
    <span className="text-slate-800">{count}</span>
  </div>
);

interface QuestionNavigatorProps {
  questionsCount: number;
  currentQuestionIndex: number;
  status: Record<string, string>;
  questionIds: string[];
  onSelect: (index: number) => void;
}

export default function QuestionNavigator({
  questionsCount,
  currentQuestionIndex,
  status,
  questionIds,
  onSelect
}: QuestionNavigatorProps) {
  const counts = {
    answered: Object.values(status).filter(s => s === 'answered' || s === 'answered-and-marked').length,
    notAnswered: Object.values(status).filter(s => s === 'not-answered').length,
    notVisited: Object.values(status).filter(s => s === 'not-visited').length,
    marked: Object.values(status).filter(s => s === 'marked-for-review' || s === 'answered-and-marked').length,
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-slate-200">
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Question Palette</h3>
      </div>
      
      <div className="p-4 grid grid-cols-2 gap-y-3 gap-x-4 border-b border-slate-100">
        <StatusLegend label="Answered" count={counts.answered} colorClass="bg-emerald-500" />
        <StatusLegend label="Not Answered" count={counts.notAnswered} colorClass="bg-red-500" />
        <StatusLegend label="Marked" count={counts.marked} colorClass="bg-violet-500" />
        <StatusLegend label="Not Visited" count={counts.notVisited} colorClass="bg-slate-200" />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-5 gap-3">
          {questionIds.map((id, idx) => (
            <button
              key={id}
              onClick={() => onSelect(idx)}
              className={`
                h-10 w-10 flex items-center justify-center font-bold text-sm transition-all relative rounded-t-lg
                ${idx === currentQuestionIndex ? 'border-2 border-[#1e3a8a] bg-blue-50 text-[#1e3a8a]' : ''}
                ${status[id] === 'not-visited' && idx !== currentQuestionIndex ? 'bg-slate-200 text-slate-600 rounded-lg' : ''}
                ${status[id] === 'not-answered' && idx !== currentQuestionIndex ? 'bg-red-500 text-white shadow-sm' : ''}
                ${status[id] === 'answered' && idx !== currentQuestionIndex ? 'bg-emerald-500 text-white shadow-sm' : ''}
                ${(status[id] === 'marked-for-review' || status[id] === 'answered-and-marked') && idx !== currentQuestionIndex ? 'bg-violet-500 text-white shadow-sm' : ''}
              `}
            >
              {idx + 1}
              {(status[id] === 'not-answered' || status[id] === 'answered' || status[id] === 'marked-for-review' || status[id] === 'answered-and-marked') && (
                <span className={`absolute bottom-0 w-full h-1 ${
                  status[id] === 'not-answered' ? 'bg-red-700' : 
                  status[id] === 'answered' ? 'bg-emerald-700' : 'bg-violet-700'
                }`}></span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
