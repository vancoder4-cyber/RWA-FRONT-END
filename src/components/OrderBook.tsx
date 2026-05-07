import React, { useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { ChevronDown, ArrowUp, AlertCircle } from 'lucide-react';
import { useOrderStore } from '../lib/store';
import { stockTokens, cryptoTokens } from '../lib/constants';

const sellOrders = Array.from({ length: 10 }).map((_, i) => ({
  price: (488.91).toFixed(2),
  amount: (0.015).toFixed(3),
  total: (16.093).toFixed(3),
}));

const buyOrders = Array.from({ length: 10 }).map((_, i) => ({
  price: (489.96).toFixed(2),
  amount: (0.015).toFixed(3),
  total: (16.093).toFixed(3),
}));

const lastTrades = Array.from({ length: 20 }).map((_, i) => ({
  price: (488.91).toFixed(2),
  amount: (0.001).toFixed(3),
  time: '17:39:07',
  side: Math.random() > 0.1 ? 'buy' : 'sell',
}));

export const OrderBook = () => {
  const [activeTab, setActiveTab] = React.useState<'orderbook' | 'trades'>('orderbook');
  const [selectedLiquidity, setSelectedLiquidity] = React.useState({
    'NYSE ArcaBook': true,
    'NASDAQ TotalView': true,
    'Blue Ocean': true,
    'MOON ATS': true,
  });
  const { currentSymbol, session, price, language, setSelectedPrice } = useOrderStore();
  const baseSymbol = currentSymbol.split('/')[0];
  const displayBaseSymbol = baseSymbol.replace('ps', '');

  const liquidityConfig = useMemo(() => {
    switch (session) {
      case 'Pre-Market':
      case 'After Hours':
        return { spread: 0.15, step: 0.15, count: 12, noiseFreq: 0.6 };
      case 'Overnight':
        return { spread: 0.80, step: 1.20, count: 11, noiseFreq: 0.35 };
      case 'Weekend':
        return { spread: 2.50, step: 2.50, count: 9, noiseFreq: 0.2 };
      default: // Regular
        return { spread: 0.05, step: 0.05, count: 15, noiseFreq: 1.0 };
    }
  }, [session]);

  const currentToken = useMemo(() => {
    return stockTokens.find(t => t.ticker === currentSymbol) || 
           cryptoTokens.find(t => t.ticker === currentSymbol) || 
           { price: '489.00' };
  }, [currentSymbol]);

  const { isMarketClosed, shouldHideOrders } = useMemo(() => {
    const isRWA = currentSymbol.includes('ps');
    if (!isRWA) return { isMarketClosed: false, shouldHideOrders: false };

    const tag = 'tag' in currentToken ? currentToken.tag : '';
    const is245 = tag === '24/5 Trading';
    const isNoTag = !tag;
    
    if (is245 && session === 'Weekend') {
      return { isMarketClosed: true, shouldHideOrders: true };
    }
    
    if (isNoTag && session !== 'Regular') {
      return { isMarketClosed: true, shouldHideOrders: true }; // Hide for all non-regular sessions for untagged
    }

    return { isMarketClosed: false, shouldHideOrders: false };
  }, [currentToken, session, currentSymbol]);

  const isPriceSuspended = useMemo(() => {
    const isRWA = currentSymbol.includes('ps');
    if (!isRWA) return false;
    const tag = 'tag' in currentToken ? currentToken.tag : '';
    return (tag === '24/5 Trading' && session === 'Weekend') || (!tag && session !== 'Regular');
  }, [currentSymbol, currentToken, session]);

  const [orders, setOrders] = React.useState({
    sell: Array.from({ length: 10 }).map((_, i) => ({
      price: (parseFloat(currentToken.price) + (10 - i) * 0.05).toFixed(2),
      amount: (Math.random() * 0.05).toFixed(3),
      total: (Math.random() * 20).toFixed(3),
    })),
    buy: Array.from({ length: 10 }).map((_, i) => ({
      price: (parseFloat(currentToken.price) - (i + 1) * 0.05).toFixed(2),
      amount: (Math.random() * 0.05).toFixed(3),
      total: (Math.random() * 20).toFixed(3),
    })),
    trades: Array.from({ length: 20 }).map((_, i) => ({
      price: (parseFloat(currentToken.price) + (Math.random() - 0.5) * 0.1).toFixed(2),
      amount: (Math.random() * 0.01).toFixed(3),
      time: new Date().toLocaleTimeString([], { hour12: false }),
      side: Math.random() > 0.5 ? 'buy' : 'sell',
    }))
  });

  React.useEffect(() => {
    if (shouldHideOrders) {
      setOrders(prev => ({
        ...prev,
        sell: [],
        buy: [],
        trades: prev.trades
      }));
      return;
    }

    const basePrice = parseFloat(currentToken.price);
    const { spread, step, count } = liquidityConfig;
    
    setOrders({
      sell: Array.from({ length: count }).map((_, i) => {
        const jitter = (session === 'Overnight' || session === 'Weekend') ? (Math.random() * step * 0.8) : 0;
        return {
          price: (basePrice + spread + (count - 1 - i) * step + jitter).toFixed(2),
          amount: (Math.random() * 0.05).toFixed(3),
          total: (Math.random() * 20).toFixed(3),
        };
      }),
      buy: Array.from({ length: count }).map((_, i) => {
        const jitter = (session === 'Overnight' || session === 'Weekend') ? (Math.random() * step * 0.8) : 0;
        return {
          price: (basePrice - spread - i * step - jitter).toFixed(2),
          amount: (Math.random() * 0.05).toFixed(3),
          total: (Math.random() * 20).toFixed(3),
        };
      }),
      trades: Array.from({ length: 20 }).map((_, i) => ({
        price: (basePrice + (Math.random() - 0.5) * 0.1).toFixed(2),
        amount: (Math.random() * 0.01).toFixed(3),
        time: new Date().toLocaleTimeString([], { hour12: false }),
        side: Math.random() > 0.5 ? 'buy' : 'sell',
      }))
    });
  }, [currentSymbol, currentToken.price, liquidityConfig, shouldHideOrders]);

  const largeOrderCounter = React.useRef(0);

  React.useEffect(() => {
    const tag = 'tag' in currentToken ? currentToken.tag : '';
    const isNoTag = !tag;
    const is245 = tag === '24/5 Trading';
    const is247 = tag === '24/7 Trading';

    // Determine update frequency
    let updateInterval = 400;

    if (isMarketClosed) return;
    
    if (is247 && session === 'Weekend') {
      updateInterval = 10000; // 10s for 24/7 on Weekend
    }

    const interval = setInterval(() => {
      setOrders(prev => {
        const newSell = [...prev.sell];
        const newBuy = [...prev.buy];
        const newTrades = [...prev.trades];

        // Skip updates based on noise frequency (lower liquidity = fewer updates)
        if (Math.random() > liquidityConfig.noiseFreq) {
          return prev;
        }

        // Update multiple sell orders (normal noise)
        const updateCount = Math.max(1, Math.floor(liquidityConfig.count / 3));
        for (let i = 0; i < updateCount; i++) {
          const sellIdx = Math.floor(Math.random() * newSell.length);
          if (newSell[sellIdx]) {
            newSell[sellIdx] = {
              ...newSell[sellIdx],
              amount: (Math.random() * 0.1).toFixed(3),
              total: (parseFloat(newSell[sellIdx].price) * Math.random() * 0.1).toFixed(3)
            };
          }
        }

        // Update multiple buy orders (normal noise)
        for (let i = 0; i < updateCount; i++) {
          const buyIdx = Math.floor(Math.random() * newBuy.length);
          if (newBuy[buyIdx]) {
            newBuy[buyIdx] = {
              ...newBuy[buyIdx],
              amount: (Math.random() * 0.1).toFixed(3),
              total: (parseFloat(newBuy[buyIdx].price) * Math.random() * 0.1).toFixed(3)
            };
          }
        }

        // Large Order / Cancellation Simulation
        largeOrderCounter.current += 1;
        if (largeOrderCounter.current >= 8) {
          largeOrderCounter.current = 0;
          const isSell = Math.random() > 0.5;
          const targetIdx = Math.floor(Math.random() * (isSell ? newSell.length : newBuy.length));
          const isCancellation = Math.random() > 0.3;
          
          if (isSell && newSell[targetIdx]) {
            const amount = isCancellation ? (Math.random() * 0.05).toFixed(3) : (5 + Math.random() * 15).toFixed(3);
            newSell[targetIdx] = {
              ...newSell[targetIdx],
              amount,
              total: (parseFloat(newSell[targetIdx].price) * parseFloat(amount)).toFixed(3)
            };
          } else if (!isSell && newBuy[targetIdx]) {
            const amount = isCancellation ? (Math.random() * 0.05).toFixed(3) : (5 + Math.random() * 15).toFixed(3);
            newBuy[targetIdx] = {
              ...newBuy[targetIdx],
              amount,
              total: (parseFloat(newBuy[targetIdx].price) * parseFloat(amount)).toFixed(3)
            };
          }
        }

        // Add a new trade
        if (Math.random() > (1.2 - liquidityConfig.noiseFreq)) {
          const side = Math.random() > 0.5 ? 'buy' : 'sell';
          const price = side === 'buy' ? (newSell[newSell.length - 1]?.price || '0') : (newBuy[0]?.price || '0');
          newTrades.unshift({
            price,
            amount: (Math.random() * 0.02).toFixed(3),
            time: new Date().toLocaleTimeString([], { hour12: false }),
            side
          });
          if (newTrades.length > 20) newTrades.pop();
        }

        return { sell: newSell, buy: newBuy, trades: newTrades };
      });
    }, updateInterval);

    return () => clearInterval(interval);
  }, [liquidityConfig, currentToken, session]);

  return (
    <div className="w-[388px] border-l border-border flex flex-col bg-background">
      <div className="h-10 px-4 flex items-center justify-between border-b border-border shrink-0">
        <div className="flex items-center gap-4 h-full">
          <button 
            onClick={() => setActiveTab('orderbook')}
            className={`text-xs font-medium h-full border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'orderbook' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            Order Book
          </button>
          <button 
            onClick={() => setActiveTab('trades')}
            className={`text-xs font-medium h-full border-b-2 transition-colors ${activeTab === 'trades' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            Last Trades
          </button>
        </div>
        <div className="flex items-center gap-2">
          {session === 'Weekend' ? (
            <span className="text-destructive font-bold text-[10px] animate-pulse">OTC Quote Display</span>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer outline-none bg-transparent p-0 border-none m-0 ring-0 focus:ring-0">
                <span className="text-destructive font-bold text-[10px] animate-pulse">Liquidity</span>
                <ChevronDown size={10} className="text-destructive" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-[#1e2329] border-border">
                {Object.keys(selectedLiquidity).map((key) => (
                  <DropdownMenuCheckboxItem
                    key={key}
                    checked={selectedLiquidity[key as keyof typeof selectedLiquidity]}
                    onCheckedChange={(checked) => setSelectedLiquidity(prev => ({ ...prev, [key]: checked }))}
                    className="text-xs focus:bg-muted focus:text-foreground"
                  >
                    {key}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <div className="relative group/bookinfo h-full flex items-center">
            <AlertCircle size={14} className="text-muted-foreground/40 cursor-help hover:text-primary transition-colors" />
            <div className="absolute top-full right-0 mt-3 w-64 p-3 bg-[#1e2329] border border-border rounded shadow-2xl text-[11px] leading-relaxed hidden group-hover/bookinfo:block z-[500] text-foreground font-normal">
              {language === 'en' 
                ? "The order book display reflects real-time exchange data for user price reference only."
                : "订单簿展示实时反映交易所数据，仅供用户作为价格参考。"}
            </div>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground cursor-pointer">
            0.1 <ChevronDown size={12} />
          </div>
        </div>
      </div>

      {activeTab === 'orderbook' ? (
        <div className="flex flex-col">
          <div className="grid grid-cols-3 px-4 py-2 text-[10px] text-muted-foreground">
            <span>Price (USDT)</span>
            <span className="text-right">Amount ({displayBaseSymbol})</span>
            <span className="text-right">Total (USDT)</span>
          </div>

          <div className="flex flex-col">
             <div className="flex flex-col justify-center">
              {!shouldHideOrders && (
                <div className="flex flex-col">
                  {orders.sell.map((order, i) => (
                    <div 
                      key={i} 
                      className="grid grid-cols-3 px-4 py-0.5 text-[11px] relative group cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedPrice(order.price)}
                    >
                      <div 
                        className="absolute inset-y-0 right-0 bg-destructive/10 transition-all duration-300" 
                        style={{ width: `${Math.min(100, (parseFloat(order.amount) / 0.1) * 100)}%` }} 
                      />
                      <span className="text-destructive z-10">{order.price}</span>
                      <span className="text-right z-10">{order.amount}</span>
                      <span className="text-right z-10">{order.total}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <span className="text-primary font-bold text-lg flex items-center gap-1">
                    {isPriceSuspended ? '--' : price} {!isPriceSuspended && <ArrowUp size={14} />}
                  </span>
                </div>
              </div>

              {!shouldHideOrders && (
                <div className="flex flex-col">
                  {orders.buy.map((order, i) => (
                    <div 
                      key={i} 
                      className="grid grid-cols-3 px-4 py-0.5 text-[11px] relative group cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedPrice(order.price)}
                    >
                      <div 
                        className="absolute inset-y-0 right-0 bg-primary/10 transition-all duration-300" 
                        style={{ width: `${Math.min(100, (parseFloat(order.amount) / 0.1) * 100)}%` }} 
                      />
                      <span className="text-primary z-10">{order.price}</span>
                      <span className="text-right z-10">{order.amount}</span>
                      <span className="text-right z-10">{order.total}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="px-4 py-2 border-t border-border flex items-center justify-between text-[10px] shrink-0">
            <div className="flex items-center gap-1">
              <span className="text-muted-foreground">B</span>
              <span className="text-foreground">56.14%</span>
            </div>
            <div className="flex-1 mx-2 h-1 bg-destructive rounded-full overflow-hidden flex">
              <div className="h-full bg-primary" style={{ width: '56.14%' }} />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-foreground">44.86%</span>
              <span className="text-muted-foreground">S</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="grid grid-cols-3 px-4 py-2 text-[10px] text-muted-foreground">
            <span>Price (USDT)</span>
            <div className="flex items-center justify-end gap-1">
              <span>Amount ({baseSymbol})</span>
              <ChevronDown size={10} />
            </div>
            <span className="text-right">Time</span>
          </div>
          <ScrollArea className="flex-1">
            {orders.trades.map((trade, i) => (
              <div key={i} className="grid grid-cols-3 px-4 py-0.5 text-[11px] hover:bg-muted/50 cursor-pointer">
                <span className={trade.side === 'buy' ? 'text-primary' : 'text-destructive'}>{trade.price}</span>
                <span className="text-right">{trade.amount}</span>
                <span className="text-right text-muted-foreground">{trade.time}</span>
              </div>
            ))}
          </ScrollArea>
        </div>
      )}
    </div>
  );
};
