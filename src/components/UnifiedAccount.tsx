import React from 'react';
import { ArrowRightLeft, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const UnifiedAccount = () => {
  return (
    <div className="border-t border-border p-4 bg-background/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-foreground">Unified account</h3>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80">
          <span className="text-xs text-foreground font-medium">Portfolio margin</span>
          <ArrowRightLeft size={12} className="text-muted-foreground" />
        </div>
        <span className="text-xs text-primary cursor-pointer hover:underline">Details</span>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-muted-foreground border-b border-dotted border-muted-foreground">MMR</span>
          <div className="flex items-center gap-1.5">
            <Gauge size={12} className="text-orange-500" />
            <span className="text-orange-500 font-medium border-b border-dotted border-orange-500">0.00%</span>
          </div>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-muted-foreground border-b border-dotted border-muted-foreground">IMR</span>
          <span className="text-foreground font-medium">0.00%</span>
        </div>
        <div className="flex justify-between items-center text-[11px]">
          <span className="text-muted-foreground border-b border-dotted border-muted-foreground">Effective margin</span>
          <span className="text-foreground font-medium">188,217.20 USDT</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" className="h-9 text-xs font-bold bg-muted/50 hover:bg-muted">
          Deposit
        </Button>
        <Button variant="secondary" className="h-9 text-xs font-bold bg-muted/50 hover:bg-muted">
          Transfer
        </Button>
      </div>
    </div>
  );
};
