import React, { useState } from 'react';
import { Wifi, ChevronUp } from 'lucide-react';
import { useOrderStore, SessionType } from '../lib/store';

const sessions: { name: SessionType; time: string }[] = [
  { name: 'Pre-Market', time: '04:00–09:30' },
  { name: 'Regular', time: '09:30–16:00' },
  { name: 'After Hours', time: '16:00–20:00' },
  { name: 'Overnight', time: '20:00–04:00' },
  { name: 'Weekend', time: 'Friday 20:00– Sunday 20:00' },
];

export const StatusBar = () => {
  const { session, setSession, language } = useOrderStore();
  const [isOpen, setIsOpen] = useState(false);

  const getSessionLabel = (name: string) => {
    if (language === 'en') return name;
    const labels: Record<string, string> = {
      'Pre-Market': '盘前',
      'Regular': '常规',
      'After Hours': '盘后',
      'Overnight': '隔夜',
      'Weekend': '周末'
    };
    return labels[name] || name;
  };

  const currentSession = sessions.find(s => s.name === session);

  return (
    <div className="h-8 border-t border-border bg-background flex items-center px-4 justify-between text-[10px] text-muted-foreground relative">
      <div className="flex items-center gap-4 overflow-hidden">
        <div className="flex gap-4 animate-marquee whitespace-nowrap">
          <span>BTCUSDT <span className="text-primary">+1.04%</span> 0.824</span>
          <span>ETHUSDT <span className="text-destructive">-1.04%</span> 0.824</span>
          <span>FLOKIUSDT <span className="text-primary">+1.04%</span> 0.824</span>
          <span>BTCUSDT <span className="text-primary">+1.04%</span> 0.824</span>
          <span>BTCUSDT <span className="text-primary">+1.04%</span> 0.824</span>
          <span>ETHUSDT <span className="text-destructive">-1.04%</span> 0.824</span>
          <span>FLOKIUSDT <span className="text-primary">+1.04%</span> 0.824</span>
          <span>BTCUSDT <span className="text-primary">+1.04%</span> 0.824</span>
        </div>
      </div>
      <div className="flex items-center gap-2 relative">
        <div 
          className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors bg-muted/30 px-2 py-0.5 rounded border border-border/50"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{getSessionLabel(currentSession?.name || '')}: {currentSession?.time} (UTC+8)</span>
          <ChevronUp size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>

        {isOpen && (
          <div className="absolute bottom-full right-0 mb-1 w-64 bg-background border border-border rounded shadow-xl z-[100] py-1 overflow-hidden">
            <div className="px-3 py-1.5 text-[9px] font-bold text-muted-foreground border-b border-border bg-muted/20">{language === 'en' ? 'SELECT SESSION' : '选择时段'}</div>
            {sessions.map((s) => (
              <div 
                key={s.name}
                className={`px-3 py-2 hover:bg-muted/80 cursor-pointer transition-all flex flex-col gap-0.5 group ${session === s.name ? 'bg-primary/10 text-primary' : 'text-foreground hover:text-primary'}`}
                onClick={() => {
                  setSession(s.name);
                  setIsOpen(false);
                }}
              >
                <div className="font-bold text-[10px] group-hover:translate-x-0.5 transition-transform">{getSessionLabel(s.name)}</div>
                <div className="text-[9px] opacity-70 group-hover:opacity-100 transition-opacity">{s.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
