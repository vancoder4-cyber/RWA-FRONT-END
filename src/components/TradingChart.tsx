import React, { useState, useEffect, useMemo } from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  Cell,
  Line
} from 'recharts';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { ExternalLink, AlertCircle } from 'lucide-react';
import { useOrderStore } from '../lib/store';
import { stockTokens, cryptoTokens } from '../lib/constants';
import { tokenData, getGenericTokenInfo } from '../lib/tokenData';

const generateInitialData = (basePrice: number, session: string) => {
  const isThin = session === 'Overnight' || session === 'Weekend';
  
  return Array.from({ length: 50 }).map((_, i) => {
    // For thin markets, leave gaps (asymmetrical incomplete distribution)
    if (isThin && Math.random() > 0.4) {
      return null;
    }

    const base = basePrice + Math.sin(i / 5) * 5;
    const volatility = isThin ? 8 : 4; // Higher volatility for sparse trades
    const open = base + (Math.random() - 0.5) * volatility;
    const close = base + (Math.random() - 0.5) * volatility;
    const high = Math.max(open, close) + Math.random() * (volatility / 2);
    const low = Math.min(open, close) - Math.random() * (volatility / 2);
    
    return {
      time: `${10 + Math.floor(i / 6)}:${(i % 6) * 10}`,
      open,
      close,
      high,
      low,
      volume: Math.floor(Math.random() * (isThin ? 200 : 1000)),
      ohlc: [open, close],
      wick: [low, high],
    };
  }).filter(Boolean) as any[];
};

const WickShape = () => {
  return null;
};

export const TradingChart = () => {
  const { currentSymbol, language, setSymbol, session } = useOrderStore();
  const baseSymbol = currentSymbol.split('/')[0];

  const currentToken = useMemo(() => {
    return stockTokens.find(t => t.ticker === currentSymbol) || 
           cryptoTokens.find(t => t.ticker === currentSymbol) || 
           { price: '489.00', name: currentSymbol };
  }, [currentSymbol]);

  const [chartData, setChartData] = useState(() => generateInitialData(parseFloat(currentToken.price), session));
  const counterRef = React.useRef(0);

  const info = tokenData[currentSymbol] || getGenericTokenInfo(currentSymbol, language);
  const t = info[language] || info;

  useEffect(() => {
    setChartData(generateInitialData(parseFloat(currentToken.price), session));
    counterRef.current = 0;
  }, [currentSymbol, currentToken.price, session]);

  useEffect(() => {
    const isRWA = currentSymbol.includes('ps');
    const tag = 'tag' in currentToken ? currentToken.tag : '';
    const isNoTag = !tag;
    const is245 = tag === '24/5 Trading';

    let isStatic = false;
    if (isRWA) {
      if (isNoTag && session !== 'Regular') {
        isStatic = true;
      } else if (is245 && session === 'Weekend') {
        isStatic = true;
      }
    }

    if (isStatic) return;

    const interval = setInterval(() => {
      setChartData(prev => {
        if (prev.length === 0) return prev;
        
        const isThin = session === 'Overnight' || session === 'Weekend';
        
        // In thin sessions, only update sometimes to simulate sparse trading
        if (isThin && Math.random() > 0.3) {
          return prev;
        }

        const lastCandle = prev[prev.length - 1];
        const volatility = isThin ? 3 : 2;
        const newClose = lastCandle.close + (Math.random() - 0.5) * volatility;
        const newHigh = Math.max(lastCandle.high, newClose);
        const newLow = Math.min(lastCandle.low, newClose);
        
        const updatedLast = {
          ...lastCandle,
          close: newClose,
          high: newHigh,
          low: newLow,
          ohlc: [lastCandle.open, newClose],
          wick: [newLow, newHigh],
        };

        counterRef.current += 1;

        if (counterRef.current >= 5) {
          counterRef.current = 0;

          // For thin markets, sometimes skip adding a new candle to create gaps
          if (isThin && Math.random() > 0.5) {
             return [...prev.slice(1, -1), updatedLast];
          }

          const nextTime = new Date();
          const timeStr = `${nextTime.getHours()}:${nextTime.getMinutes()}:${nextTime.getSeconds()}`;
          const newCandle = {
            time: timeStr,
            open: updatedLast.close,
            close: updatedLast.close + (Math.random() - 0.5) * 1,
            high: updatedLast.close + Math.random() * 1,
            low: updatedLast.close - Math.random() * 1,
            volume: Math.floor(Math.random() * (isThin ? 150 : 800)) + (isThin ? 50 : 200),
            ohlc: [updatedLast.close, updatedLast.close],
            wick: [updatedLast.close, updatedLast.close]
          };
          return [...prev.slice(1, -1), updatedLast, newCandle];
        }

        return [...prev.slice(0, -1), updatedLast];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [currentToken, currentSymbol, session]);

  return (
    <div className="flex-1 flex flex-col bg-background min-h-[400px] overflow-hidden">
      <Tabs defaultValue="chart" className="flex-1 flex flex-col overflow-hidden">
        <div className="h-10 border-b border-border flex items-center px-2 justify-between shrink-0">
          <TabsList className="h-full bg-transparent p-0 gap-4">
            <TabsTrigger value="chart" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">Chart</TabsTrigger>
            <TabsTrigger value="depth" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">Depth</TabsTrigger>
            <TabsTrigger value="info" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">Info</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground mr-2">
            <div className="relative group/info">
              <AlertCircle size={14} className="text-muted-foreground/50 cursor-help hover:text-primary transition-colors" />
              <div className="absolute top-full right-0 mt-2 w-64 p-3 bg-[#1e2329] border border-border rounded shadow-2xl text-[11px] leading-relaxed hidden group-hover/info:block z-[300] text-foreground font-normal">
                {language === 'en' 
                  ? "The market data is sourced from Nasdaq, serving as a price reference for corresponding security tokens."
                  : "行情数据源自纳斯达克（Nasdaq），仅用作相关证券代币的价格参考。"}
              </div>
            </div>
            <span className="cursor-pointer hover:text-foreground">Time</span>
            <span className="cursor-pointer hover:text-foreground">1s</span>
            <span className="cursor-pointer hover:text-foreground">15m</span>
            <span className="cursor-pointer hover:text-foreground font-bold text-foreground">1H</span>
            <span className="cursor-pointer hover:text-foreground">4H</span>
            <span className="cursor-pointer hover:text-foreground">1D</span>
            <span className="cursor-pointer hover:text-foreground">1W</span>
            <div className="w-px h-3 bg-border mx-1" />
            <span className="cursor-pointer hover:text-foreground">Indicators</span>
          </div>
        </div>

        <TabsContent value="chart" className="flex-1 flex flex-col p-4 gap-2 overflow-hidden m-0">
          {/* Price Pane */}
          <div className="flex-[3] min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart 
                data={chartData} 
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                barGap="-100%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2329" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  stroke="#848e9c"
                  interval={6}
                  hide={true}
                  scale="band"
                  padding={{ left: 10, right: 10 }}
                />
                <YAxis 
                  orientation="right" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  stroke="#848e9c"
                  domain={['auto', 'auto']}
                  allowDataOverflow={false}
                />
                <Tooltip 
                  cursor={false}
                  contentStyle={{ backgroundColor: '#161a1e', border: '1px solid #2b3139', fontSize: '10px' }}
                  itemStyle={{ color: '#ffffff' }}
                  labelStyle={{ color: '#848e9c', marginBottom: '4px' }}
                  formatter={(value: any) => {
                    if (Array.isArray(value)) return [`O: ${value[0].toFixed(2)} C: ${value[1].toFixed(2)}`, 'Price'];
                    return [value, 'Value'];
                  }}
                />
                {/* Wick */}
                <Bar dataKey="wick" barSize={8} shape={<WickShape />} isAnimationActive={false}>
                  {chartData.map((entry, index) => (
                    <Cell key={`wick-${index}`} fill={entry.close >= entry.open ? '#00c076' : '#f6465d'} />
                  ))}
                </Bar>
                {/* Body */}
                <Bar dataKey="ohlc" barSize={8} isAnimationActive={false}>
                  {chartData.map((entry, index) => (
                    <Cell key={`body-${index}`} fill={entry.close >= entry.open ? '#00c076' : '#f6465d'} />
                  ))}
                </Bar>
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Volume Pane */}
          <div className="h-24 min-h-0 border-t border-border pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2329" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  stroke="#848e9c"
                  interval={6}
                />
                <YAxis 
                  orientation="right" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  stroke="#848e9c"
                  hide={true}
                />
                <Tooltip 
                  cursor={false}
                  contentStyle={{ backgroundColor: '#161a1e', border: '1px solid #2b3139', fontSize: '10px' }}
                  itemStyle={{ color: '#ffffff' }}
                />
                <Bar dataKey="volume" radius={[1, 1, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-vol-${index}`} 
                      fill={entry.close >= entry.open ? '#00c076' : '#f6465d'} 
                      opacity={0.5}
                    />
                  ))}
                </Bar>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="depth" className="flex-1 p-4 m-0">
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
            Depth Chart Placeholder
          </div>
        </TabsContent>

        <TabsContent value="info" className="flex-1 overflow-hidden m-0">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-8">
              {/* Token Info */}
              <section className="space-y-4">
                <h3 className="text-lg font-bold">{language === 'en' ? 'Token Info' : '代币信息'}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.description}
                </p>
                <div className="flex gap-4">
                  <Button variant="outline" size="sm" className="h-8 text-xs gap-2">
                    <ExternalLink size={14} /> Website
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs gap-2">
                    <ExternalLink size={14} /> Whitepaper
                  </Button>
                </div>
              </section>

              {/* Core Data */}
              <section className="space-y-4">
                <h3 className="text-lg font-bold">{language === 'en' ? 'Core Data' : '核心数据'}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.entries(t.core).map(([key, val]: [string, any]) => (
                    <div key={key} className="space-y-1">
                      <div className="text-[10px] text-muted-foreground uppercase">
                        {language === 'en' ? key.replace(/([A-Z])/g, ' $1').trim() : val.split(' ')[0]}
                      </div>
                      <div className="text-sm font-medium">
                        {language === 'en' ? val : val.split(' ').slice(1).join(' ')}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Stock Info */}
              <section className="space-y-4">
                <h3 className="text-lg font-bold">{language === 'en' ? 'Stock Info' : '股票信息'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Price Data */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{language === 'en' ? 'Price Data' : '价格数据'}</h4>
                    <div className="space-y-2">
                      {Object.entries(t.stock.price).map(([key, val]: [string, any]) => (
                        <div key={key} className="flex justify-between text-sm border-b border-border/50 pb-1">
                          <span className="text-muted-foreground">{language === 'en' ? key.toUpperCase() : val.split(' ')[0]}</span>
                          <span>{language === 'en' ? val : val.split(' ').slice(1).join(' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial Data */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{language === 'en' ? 'Financial Data' : '财务数据'}</h4>
                    <div className="space-y-2">
                      {Object.entries(t.stock.financial).map(([key, val]: [string, any]) => (
                        <div key={key} className="flex justify-between text-sm border-b border-border/50 pb-1">
                          <span className="text-muted-foreground">{language === 'en' ? key.toUpperCase() : val.split(' ')[0]}</span>
                          <span>{language === 'en' ? val : val.split(' ').slice(1).join(' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Company Profile */}
              <section className="space-y-4">
                <h3 className="text-lg font-bold">{language === 'en' ? 'Company Profile' : '公司概况'}</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-[10px] text-muted-foreground uppercase">{language === 'en' ? 'Industry' : '行业'}</div>
                      <div className="text-sm">{language === 'en' ? t.stock.profile.industry : t.stock.profile.industry}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] text-muted-foreground uppercase">{language === 'en' ? 'Headquarters' : '总部'}</div>
                      <div className="text-sm">{language === 'en' ? t.stock.profile.hq : t.stock.profile.hq}</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t.stock.profile.desc}
                  </p>
                </div>
              </section>

              {/* Corporate Actions */}
              <section className="space-y-4">
                <h3 className="text-lg font-bold">Corporate Actions</h3>
                <div className="overflow-x-auto border border-border/50 rounded-lg">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-muted/30 text-muted-foreground uppercase text-[10px]">
                      <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Assets Code</th>
                        <th className="px-4 py-3 font-medium">Action Type</th>
                        <th className="px-4 py-3 font-medium">Details</th>
                        <th className="px-4 py-3 font-medium">Action Status</th>
                        <th className="px-4 py-3 font-medium text-right">Coefficient Adjustment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {[
                        { date: '1/26/2026', type: 'Issue new stocks', details: 'Authorize and record the issuance of new shares to shareholders', status: 'Pending', adjustment: ['1.5800', '1.5801'] },
                        { date: '1/25/2026', type: 'Distribute dividends', details: 'Declare and handle the corresponding dividend distribution at the underlying level', status: 'Completed', adjustment: ['1.0025', '1.5800'] },
                        { date: '1/24/2026', type: 'Stock split', details: 'Adjust the quantity of tokens/shares in circulation', status: 'Completed', adjustment: ['1.0023', '1.0025'] },
                        { date: '1/24/2026', type: 'Direct issuance plan', details: 'Adjust the quantity of tokens/shares in circulation', status: 'Completed', adjustment: ['1.0018', '1.0023'] },
                        { date: '1/22/2026', type: 'Distribute dividends', details: 'Raise funds directly from investors at a discounted price', status: 'Completed', adjustment: ['1.0001', '1.0018'] },
                      ].map((action, i) => (
                        <tr key={i} className="hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-3 text-muted-foreground">{action.date}</td>
                          <td className="px-4 py-3">
                            <span 
                              className="text-primary hover:underline cursor-pointer font-medium"
                              onClick={() => setSymbol(baseSymbol)}
                            >
                              {baseSymbol}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-medium">{action.type}</td>
                          <td className="px-4 py-3 text-muted-foreground max-w-[300px] leading-relaxed">{action.details}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase ${action.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'}`}>
                              {action.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <span className="text-muted-foreground">{action.adjustment[0]}</span>
                              <span className="text-muted-foreground">→</span>
                              <span className="font-bold">{action.adjustment[1]}</span>
                              <span className={`ml-2 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${action.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-500'}`}>
                                {action.status}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};
