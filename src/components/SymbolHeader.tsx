import React, { useState, useMemo, useEffect } from 'react';
import { ChevronDown, Star, Search, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useOrderStore } from '../lib/store';

import { cryptoTokens, stockTokens } from '../lib/constants';

export const SymbolHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Spot');
  const [activeSubCategory, setActiveSubCategory] = useState('Security Token');
  const [sortConfig, setSortConfig] = useState<{ key: 'price' | 'change' | null, direction: 'asc' | 'desc' | null }>({ key: null, direction: null });
  const { language, currentSymbol, setSymbol, price, setPrice, session } = useOrderStore();

  useEffect(() => {
    if (isOpen) {
      const isRWA = currentSymbol.includes('ps');
      if (isRWA) {
        setActiveCategory(language === 'en' ? 'Security Token' : '证券型代币');
      } else {
        setActiveCategory(language === 'en' ? 'Spot' : '现货');
      }
    }
  }, [isOpen, currentSymbol, language]);

  const currentToken = useMemo(() => {
    return stockTokens.find(t => t.ticker === currentSymbol) || stockTokens[0];
  }, [currentSymbol]);

  const baseSymbol = currentSymbol.split('/')[0];

  const mainCategories = language === 'en' 
    ? ['Favorites', 'Spot', 'Futures', 'Options', 'Security Token']
    : ['收藏', '现货', '合约', '期权', '证券型代币'];
    
  const spotSubCategories = language === 'en'
    ? ['All', 'Crypto', 'Pre-IPOs']
    : ['全部', '加密货币', 'Pre-IPOs'];

  const handleSort = (key: 'price' | 'change') => {
    let direction: 'asc' | 'desc' = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const currentList = useMemo(() => {
    const isSpot = activeCategory === 'Spot' || activeCategory === '现货';
    let list = isSpot ? cryptoTokens : stockTokens;
    
    if (sortConfig.key) {
      list = [...list].sort((a, b) => {
        const valA = sortConfig.key === 'price' ? parseFloat(a.price) : parseFloat(a.change.replace('%', ''));
        const valB = sortConfig.key === 'price' ? parseFloat(b.price) : parseFloat(b.change.replace('%', ''));
        
        if (sortConfig.direction === 'asc') {
          return valA - valB;
        } else {
          return valB - valA;
        }
      });
    }
    return list;
  }, [activeCategory, sortConfig]);

  const isPriceSuspended = useMemo(() => {
    const isRWA = currentSymbol.includes('ps');
    if (!isRWA) return false;
    const tag = 'tag' in currentToken ? currentToken.tag : '';
    return (tag === '24/5 Trading' && session === 'Weekend') || (!tag && session !== 'Regular');
  }, [currentSymbol, currentToken, session]);

  return (
    <div className="h-14 border-b border-border flex items-center px-4 gap-6 bg-background relative z-[100]">
      <div 
        className="flex items-center gap-3 h-full"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="flex items-center gap-2 h-full">
          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm shrink-0 shadow-sm border border-primary/10">
            {currentToken.ticker[0]}
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1">
              <div className="flex items-baseline gap-1.5 hover:bg-muted/50 px-1 py-0.5 rounded cursor-pointer transition-colors group">
                <span className="font-bold text-lg leading-none group-hover:text-primary transition-colors">
                  {currentSymbol.includes('ps') ? currentSymbol.split('ps')[0] : currentSymbol}
                </span>
                {currentSymbol.includes('ps') && (
                  <span className="text-sm text-muted-foreground font-medium pb-0.5">
                    {currentSymbol.split('ps')[0]}1
                  </span>
                )}
                <ChevronDown size={14} className={`ml-0.5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </div>
              <Star size={14} className="text-muted-foreground cursor-pointer hover:text-yellow-500 transition-colors shrink-0" />
              {currentSymbol.includes('ps') && (
                <div className="ml-1 flex items-center h-full">
                  <span className={`text-[11px] border px-1.5 py-0.5 rounded-sm font-bold whitespace-nowrap flex items-center h-[20px] ${isPriceSuspended ? 'border-destructive/30 text-destructive bg-destructive/5' : 'border-border text-muted-foreground bg-muted/20'}`}>
                    {isPriceSuspended 
                      ? (language === 'en' ? 'Market Closed' : '休市')
                      : (language === 'en' ? session : (session === 'Regular' ? '常规' : session === 'Pre-Market' ? '盘前' : session === 'After Hours' ? '盘后' : session === 'Overnight' ? '隔夜' : '周末'))
                    }
                  </span>
                </div>
              )}
            </div>
            {currentToken.tag && (
              <div className="px-1 -mt-0.5">
                <span className="text-[10px] text-black bg-primary px-1.5 py-0.5 rounded font-bold whitespace-nowrap">{currentToken.tag}</span>
              </div>
            )}
          </div>
        </div>

        {isOpen && (
          <div className="absolute top-[calc(100%-1px)] left-0 w-[480px] bg-background border border-border rounded-b-md shadow-2xl flex flex-col overflow-hidden">
            <div className="p-3 border-b border-border flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                <Input placeholder={language === 'en' ? 'Search' : '搜索'} className="h-8 pl-8 bg-muted border-none text-xs" />
              </div>
            </div>
            
            <div className="flex flex-col max-h-[600px] min-h-[300px]">
              <div className="flex border-b border-border bg-muted/30 px-2 shrink-0">
                {mainCategories.map((cat) => (
                  <div 
                    key={cat}
                    className={`px-4 py-2 text-xs cursor-pointer transition-colors border-b-2 ${activeCategory === cat ? 'border-primary text-primary font-medium' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </div>
                ))}
              </div>

              {activeCategory === 'Spot' && (
                <div className="flex gap-4 px-4 py-2 bg-muted/10 border-b border-border shrink-0">
                  {spotSubCategories.map((sub) => (
                    <div 
                      key={sub}
                      className={`text-[11px] cursor-pointer transition-colors ${activeSubCategory === sub ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setActiveSubCategory(sub)}
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex-1 flex flex-col min-h-0">
                <div className="grid grid-cols-3 px-4 py-2 text-[10px] text-muted-foreground border-b border-border shrink-0">
                  <span>{language === 'en' ? 'Ticker' : '币种'}</span>
                  <span 
                    className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-foreground transition-colors"
                    onClick={() => handleSort('price')}
                  >
                    {activeCategory === 'Security Token' ? (language === 'en' ? 'Last Price' : '最新价') : (language === 'en' ? 'Price' : '价格')}
                    <ArrowUpDown size={10} />
                  </span>
                  <span 
                    className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-foreground transition-colors"
                    onClick={() => handleSort('change')}
                  >
                    {activeCategory === 'Security Token' ? (language === 'en' ? '24h Change' : '24h 涨跌') : (language === 'en' ? 'Change' : '涨跌幅')}
                    <ArrowUpDown size={10} />
                  </span>
                </div>
                <ScrollArea className="h-[320px]">
                  <div className="flex flex-col">
                    {currentList.map((token) => (
                      <div 
                        key={token.ticker} 
                        className={`grid grid-cols-3 px-4 py-2 text-xs hover:bg-muted/50 cursor-pointer group ${currentSymbol === token.ticker ? 'bg-primary/5' : ''}`}
                        onClick={() => {
                          setSymbol(token.ticker);
                          setPrice(token.price);
                          setIsOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-muted rounded-full flex items-center justify-center text-[8px] font-bold shrink-0">
                            {token.ticker[0]}
                          </div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <div className="flex items-baseline gap-1">
                                <span className={`font-medium group-hover:text-primary ${currentSymbol === token.ticker ? 'text-primary' : ''}`}>
                                  {token.ticker.includes('ps') ? token.ticker.split('ps')[0] : token.ticker}
                                </span>
                                {token.ticker.includes('ps') && (
                                  <span className="text-[10px] text-muted-foreground font-normal">
                                    {token.ticker.split('ps')[0]}1
                                  </span>
                                )}
                              </div>
                              {/* Tag Label */}
                              {'tag' in token && token.tag && (
                                <span className="text-[8px] bg-primary/10 text-primary px-1 rounded font-bold whitespace-nowrap">
                                  {token.tag}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              {token.ticker.includes('ps') ? '' : token.name}
                            </span>
                          </div>
                        </div>
                        <span className="text-right flex items-center justify-end">{token.price}</span>
                        <span className={`text-right flex items-center justify-end ${token.change.startsWith('+') ? 'text-primary' : 'text-destructive'}`}>
                          {token.change}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col">
          <span className="text-primary font-bold text-lg">{isPriceSuspended ? '--' : price}</span>
          <span className={`text-[10px] ${isPriceSuspended ? 'text-muted-foreground' : (currentToken.change.startsWith('+') ? 'text-primary' : 'text-destructive')}`}>
            {isPriceSuspended ? '0.00%' : currentToken.change}
          </span>
        </div>

        <div className="flex gap-5">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground">24h High</span>
            <span className="text-xs font-medium">491.37</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground">24h Low</span>
            <span className="text-xs font-medium">472.14</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground">24h Volume ({baseSymbol})</span>
            <span className="text-xs font-medium">27,870,238.88</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground">24h Volume (USDT)</span>
            <span className="text-xs font-medium">1,788,470,385.10</span>
          </div>
        </div>
      </div>
    </div>
  );
};
