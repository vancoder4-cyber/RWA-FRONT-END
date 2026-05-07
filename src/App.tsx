import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { SymbolHeader } from './components/SymbolHeader';
import { useOrderStore } from './lib/store';
import { TradingChart } from './components/TradingChart';
import { OrderBook } from './components/OrderBook';
import { TradingPanel } from './components/TradingPanel';
import { BottomTabs } from './components/BottomTabs';
import { StatusBar } from './components/StatusBar';
import { Toaster } from 'sonner';
import { stockTokens } from './lib/constants';

export default function App() {
  const [bottomHeight, setBottomHeight] = useState(300);
  const isResizing = useRef(false);

  const startResizing = useCallback(() => {
    isResizing.current = true;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  }, []);

  const stopResizing = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (!isResizing.current) return;
    
    const newHeight = window.innerHeight - e.clientY - 32; // 32 is StatusBar height
    if (newHeight > 100 && newHeight < window.innerHeight - 200) {
      setBottomHeight(newHeight);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);

  // Price jumping logic
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const updatePrice = () => {
      const state = useOrderStore.getState();
      const currentSymbol = state.currentSymbol;
      const session = state.session;
      
      // Determine if the price should be static
      const isRWA = currentSymbol.includes('ps');
      let isStatic = false;

      if (isRWA) {
        const currentToken = stockTokens.find((t: any) => t.ticker === currentSymbol);
        const tag = currentToken?.tag || '';
        const isNoTag = !tag;
        const is245 = tag === '24/5 Trading';

        if (isNoTag && session !== 'Regular') {
          isStatic = true;
        } else if (is245 && session === 'Weekend') {
          isStatic = true;
        }
      }

      if (!isStatic) {
        const currentPrice = parseFloat(state.price);
        const fluctuationPercent = (Math.random() * 0.4 + 0.1) / 100; // 0.1% to 0.5%
        const direction = Math.random() > 0.5 ? 1 : -1;
        const newPrice = currentPrice * (1 + direction * fluctuationPercent);
        
        const nextPrice = newPrice.toFixed(2);
        state.setPrice(nextPrice);
        useOrderStore.getState().matchOrders(nextPrice);
      }
      
      const nextInterval = Math.floor(Math.random() * 4000 + 1000); // 1s to 5s
      timeoutId = setTimeout(updatePrice, nextInterval);
    };

    updatePrice(); 
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground selection:bg-primary/30 overflow-hidden">
      <Navbar />
      <SymbolHeader />
      
      <main className="flex-1 flex min-h-0 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-y-auto scrollbar-hide">
          <div className="flex flex-col md:flex-row shrink-0">
            <TradingChart />
            <OrderBook />
          </div>
          
          <div 
            style={{ minHeight: `${bottomHeight}px` }} 
            className="relative flex flex-col shrink-0 border-t border-border"
          >
            <div 
              onMouseDown={startResizing}
              className="absolute -top-0.5 left-0 right-0 h-1 cursor-row-resize z-50 hover:bg-primary/50 transition-colors"
            />
            <BottomTabs />
          </div>
        </div>
        <TradingPanel />
      </main>

      <StatusBar />
      <Toaster position="top-right" expand={false} richColors duration={3000} />
    </div>
  );
}
