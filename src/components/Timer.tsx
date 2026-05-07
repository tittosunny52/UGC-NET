import { Timer as TimerIcon } from 'lucide-react';

interface TimerProps {
  seconds: number;
}

export default function Timer({ seconds }: TimerProps) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-white/10 px-4 py-2 rounded border border-white/20 flex flex-col items-center min-w-[120px]">
      <span className="text-[9px] block opacity-70 uppercase font-black tracking-widest text-white">Time Left</span>
      <span className="text-xl font-mono font-bold text-emerald-400 tabular-nums">
        {format(hours)}:{format(mins)}:{format(secs)}
      </span>
    </div>
  );
}
