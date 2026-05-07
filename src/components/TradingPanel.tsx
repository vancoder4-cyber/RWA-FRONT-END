import React, { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ChevronDown, Info, ChevronUp, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useOrderStore } from '../lib/store';
import { toast } from 'sonner';
import { UnifiedAccount } from './UnifiedAccount';

import { cryptoTokens, stockTokens } from '../lib/constants';

type OrderType = 'Limit' | 'Market' | 'Trigger' | 'TWAP' | 'OCO' | 'TP/SL' | 'Trailing Stop' | 'Iceberg';

export const TradingPanel = () => {
  const [orderType, setOrderType] = useState<OrderType>('Limit');
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [isMargin, setIsMargin] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [postOnly, setPostOnly] = useState(false);
  
  const [price, setPrice] = useState('489.00');
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState('0.00');

  const [priceError, setPriceError] = useState(false);
  const [amountError, setAmountError] = useState(false);

  const { addOrder, session: currentSession, language, currentSymbol, balances, frozenBalances, price: marketPrice, selectedPrice, setSelectedPrice } = useOrderStore();

  const baseSymbol = currentSymbol.split('/')[0];
  const displayBaseSymbol = baseSymbol.replace('ps', '');
  
  const availableBalance = useMemo(() => {
    if (side === 'buy') {
      const total = balances['USDT'] || 0;
      const frozen = frozenBalances['USDT'] || 0;
      return (total - frozen).toLocaleString(undefined, { minimumFractionDigits: 2 }) + ' USDT';
    } else {
      const total = balances[baseSymbol] || 0;
      const frozen = frozenBalances[baseSymbol] || 0;
      return (total - frozen).toLocaleString(undefined, { minimumFractionDigits: 4 }) + ' ' + displayBaseSymbol;
    }
  }, [balances, frozenBalances, side, baseSymbol, displayBaseSymbol]);

  const currentToken = useMemo(() => {
    return stockTokens.find(t => t.ticker === currentSymbol) || 
           cryptoTokens.find(t => t.ticker === currentSymbol) || 
           { ticker: currentSymbol, tag: '', price: '0.00' };
  }, [currentSymbol]);

  const maxBuy = useMemo(() => {
    const p = parseFloat(price) || 1;
    const usdt = balances['USDT'] || 0;
    return (usdt / p).toLocaleString(undefined, { maximumFractionDigits: 4 });
  }, [balances, price]);

  const estFee = useMemo(() => {
    const t = parseFloat(total) || 0;
    return (t * 0.001).toLocaleString(undefined, { minimumFractionDigits: 4 });
  }, [total]);

  const conditionalTypes: OrderType[] = ['Trigger', 'TWAP', 'OCO', 'TP/SL', 'Trailing Stop', 'Iceberg'];

  const getOrderTypeLabel = (type: string) => {
    if (language === 'en') return type === 'Market' ? 'Instant' : type;
    const labels: Record<string, string> = {
      'Limit': '限价',
      'Market': '闪兑',
      'Trigger': '条件单',
      'TWAP': '时间加权',
      'OCO': 'OCO',
      'TP/SL': '止盈止损',
      'Trailing Stop': '追踪止损',
      'Iceberg': '冰山单'
    };
    return labels[type] || type;
  };

  const isOrderTypeDisabled = (type: OrderType) => {
    const isRWA = currentSymbol.includes('ps');
    if (!isRWA) return false;

    const tag = 'tag' in currentToken ? currentToken.tag : '';
    
    // 24/7 Trading tokens: Weekend is open for Limit and Market
    if (tag === '24/7 Trading') {
      if (currentSession === 'Weekend') {
        return type !== 'Limit' && type !== 'Market';
      }
      if (currentSession === 'Regular') return false;
      return type !== 'Limit';
    }

    // 24/5 Trading tokens: Suspended on Weekend, Limit only in other non-regular sessions
    if (tag === '24/5 Trading') {
      if (currentSession === 'Weekend') return true;
      if (currentSession === 'Regular') return false;
      return type !== 'Limit';
    }

    // No Tag tokens: Only Regular session allowed
    if (currentSession === 'Regular') return false;
    return true;
  };

  const isCurrentDisabled = isOrderTypeDisabled(orderType);

  const isPriceSuspended = useMemo(() => {
    const isRWA = currentSymbol.includes('ps');
    if (!isRWA) return false;
    const tag = 'tag' in currentToken ? currentToken.tag : '';
    return (tag === '24/5 Trading' && currentSession === 'Weekend') || (!tag && currentSession !== 'Regular');
  }, [currentSymbol, currentToken, currentSession]);

  useEffect(() => {
    if (selectedPrice) {
      setPrice(selectedPrice);
      setSelectedPrice(null);
    }
  }, [selectedPrice, setSelectedPrice]);

  useEffect(() => {
    if (orderType === 'Limit' && !isCurrentDisabled) {
      setPrice(useOrderStore.getState().price || '0.00');
    }
  }, [orderType, isCurrentDisabled, currentSymbol]);

  useEffect(() => {
    const p = parseFloat(price) || 0;
    const a = parseFloat(amount) || 0;
    if (p > 0) setPriceError(false);
    if (a > 0) setAmountError(false);
    setTotal((p * a).toFixed(2));
  }, [price, amount]);

  const handleAction = () => {
    if (isCurrentDisabled) return;
    const isMarket = orderType === 'Market';
    const priceVal = parseFloat(price) || 0;
    const amountVal = parseFloat(amount) || 0;

    if (!isMarket && priceVal <= 0) {
      setPriceError(true);
      return;
    }
    if (amountVal <= 0) {
      setAmountError(true);
      return;
    }

    const inputAmount = parseFloat(amount) || 0;
    const currentPrice = parseFloat(price) || 1;
    
    let finalAmount = amount || '0';
    let finalTotal = total;

    if (isMarket) {
      // In Market mode, user inputs USDT amount (total cost)
      finalTotal = inputAmount.toFixed(2);
      finalAmount = (inputAmount / currentPrice).toFixed(4);
    }

    // Check for sufficient balance
    if (side === 'buy') {
      const availableUSDT = (balances['USDT'] || 0) - (frozenBalances['USDT'] || 0);
      if (parseFloat(finalTotal) > availableUSDT) {
        toast.error('Order Submitted Failed, No Sufficient Balance', {
          style: {
            backgroundColor: '#161a1e',
            border: '1px solid #2b3139',
            color: '#ff4d4f',
          }
        });
        return;
      }
    } else {
      const availableToken = (balances[baseSymbol] || 0) - (frozenBalances[baseSymbol] || 0);
      if (parseFloat(finalAmount) > availableToken) {
        toast.error('Order Submitted Failed, No Sufficient Balance', {
          style: {
            backgroundColor: '#161a1e',
            border: '1px solid #2b3139',
            color: '#ff4d4f',
          }
        });
        return;
      }
    }

    addOrder(
      {
        type: orderType,
        side,
        price: isMarket ? 'Market' : price,
        amount: finalAmount,
        total: finalTotal,
      },
      isMarket
    );

    if (isMarket) {
      toast.success('Order Filled', {
        style: {
          backgroundColor: '#161a1e',
          border: '1px solid #2b3139',
          color: '#00c076',
        }
      });
    } else {
      toast.success(`${orderType} Order Submitted`, {
        style: {
          backgroundColor: '#161a1e',
          border: '1px solid #2b3139',
          color: '#00c076',
        }
      });
    }
  };

  return (
    <div className="w-[388px] border-l border-border flex flex-col bg-background overflow-hidden">
      <ScrollArea className="flex-1">
        <div className="p-4 flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="text-foreground font-medium">20080315...(7440)</span>
              <span className="text-muted-foreground bg-muted/50 px-1 rounded">PM</span>
              <div className="flex items-center gap-0.5 text-primary cursor-pointer hover:opacity-80">
                <span>Main</span>
                <ChevronDown size={12} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Margin</span>
              <div 
                onClick={() => setIsMargin(!isMargin)}
                className={`w-8 h-4 rounded-full relative cursor-pointer transition-colors ${isMargin ? 'bg-primary' : 'bg-muted'}`}
              >
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${isMargin ? 'right-0.5' : 'left-0.5'}`} />
              </div>
            </div>
          </div>

          {/* Buy/Sell Selector */}
          <div className="relative flex h-10 bg-muted rounded-md overflow-hidden p-1">
            <button 
              onClick={() => setSide('buy')}
              className={`flex-1 relative z-10 text-sm font-bold transition-colors ${side === 'buy' ? 'text-white' : 'text-muted-foreground'}`}
            >
              {side === 'buy' && (
                <div 
                  className="absolute inset-0 bg-primary" 
                  style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0% 100%)', margin: '-4px' }}
                />
              )}
              <span className="relative">Buy</span>
            </button>
            <button 
              onClick={() => setSide('sell')}
              className={`flex-1 relative z-10 text-sm font-bold transition-colors ${side === 'sell' ? 'text-white' : 'text-muted-foreground'}`}
            >
              {side === 'sell' && (
                <div 
                  className="absolute inset-0 bg-destructive" 
                  style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)', margin: '-4px' }}
                />
              )}
              <span className="relative">Sell</span>
            </button>
          </div>

          <div className="flex items-center gap-4 border-b border-border/50 pb-2 relative">
            {['Market', 'Limit'].map((type) => (
              <div key={type} className="relative group/tabinfo">
                <button
                  disabled={isOrderTypeDisabled(type as OrderType)}
                  onClick={() => {
                    setOrderType(type as OrderType);
                    setIsDropdownOpen(false);
                  }}
                  className={`text-sm font-medium transition-colors relative disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 ${orderType === type ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {getOrderTypeLabel(type)}
                  {type === 'Market' && (
                    <AlertCircle size={10} className="text-muted-foreground/50" />
                  )}
                  {orderType === type && <div className="absolute -bottom-[9px] left-0 right-0 h-0.5 bg-primary" />}
                </button>
                {type === 'Market' && (
                  <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-[#1e2329] border border-border rounded shadow-2xl text-[11px] leading-relaxed hidden group-hover/tabinfo:block z-[400] text-foreground font-normal">
                    {language === 'en' 
                      ? "Tracks Nasdaq best price for token subscription/redemption."
                      : "追踪Nasdaq最优价格用于代币申赎"}
                  </div>
                )}
              </div>
            ))}
            
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`text-sm font-medium transition-colors flex items-center gap-1 relative group/trigger ${conditionalTypes.includes(orderType) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <span className="group-hover/trigger:text-primary transition-colors">
                  {conditionalTypes.includes(orderType) ? getOrderTypeLabel(orderType) : (language === 'en' ? 'Trigger' : '条件单')}
                </span>
                <ChevronDown size={14} className="group-hover/trigger:text-primary transition-colors" />
                {conditionalTypes.includes(orderType) && <div className="absolute -bottom-[9px] left-0 right-0 h-0.5 bg-primary" />}
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-background border border-border rounded shadow-xl z-50 py-1">
                  {conditionalTypes.map((type) => {
                    const disabled = isOrderTypeDisabled(type);
                    return (
                      <div 
                        key={type}
                        className={`px-3 py-2 text-xs transition-colors ${disabled ? 'opacity-30 cursor-not-allowed' : 'hover:bg-muted cursor-pointer'}`}
                        onClick={() => {
                          if (!disabled) {
                            setOrderType(type);
                            setIsDropdownOpen(false);
                          }
                        }}
                      >
                        {getOrderTypeLabel(type)}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Input Fields */}
          <div className={`flex flex-col gap-3 transition-opacity ${isCurrentDisabled ? 'opacity-40 pointer-events-none select-none' : ''}`}>
            
            {/* Ticker Info Header for Transaction Window */}
            <div className="flex items-center gap-2 px-1 mb-1 group/tickerinfo relative">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-[10px]">
                {currentToken.ticker[0]}
              </div>
              <div className="flex items-baseline gap-1.5 cursor-help">
                <span className="font-bold text-sm text-foreground">{displayBaseSymbol}</span>
                {currentSymbol.includes('ps') && (
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">{displayBaseSymbol}1</span>
                )}
                <AlertCircle size={12} className="text-muted-foreground/50 ml-0.5" />
              </div>

              {/* Ticker Info Tooltip */}
              <div className="absolute left-0 bottom-full mb-2 w-64 p-3 bg-[#1e2329] border border-border rounded shadow-2xl text-[11px] leading-relaxed hidden group-hover/tickerinfo:block z-[400] text-foreground font-normal">
                {language === 'en' 
                  ? "Security tokens are 1:1 backed by real-world assets. Nasdaq market data is for price reference only."
                  : "证券代币底层由 1:1 真实资产锚定。纳斯达克市场行情仅作为价格参考建议。"}
              </div>
            </div>

            {/* Dynamic Fields based on Order Type */}
            
            {/* TWAP Fields */}
            {orderType === 'TWAP' && (
              <>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1 group focus-within:border-primary transition-colors">
                  <span className="text-[10px] text-muted-foreground">Total Quantity</span>
                  <div className="flex items-center justify-between">
                    <input 
                      type="text" 
                      placeholder="0" 
                      value={amount}
                      disabled={isCurrentDisabled}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" 
                    />
                    <span className="text-xs font-bold text-foreground">{displayBaseSymbol}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                    <span className="text-[10px] text-muted-foreground">Running Time (h)</span>
                    <input type="text" defaultValue="1" disabled={isCurrentDisabled} className="bg-transparent border-none text-sm font-bold text-foreground focus:outline-none w-full" />
                  </div>
                  <div className="flex-1 bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                    <span className="text-[10px] text-muted-foreground">Running Time (m)</span>
                    <input type="text" defaultValue="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-sm font-bold text-foreground focus:outline-none w-full" />
                  </div>
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Frequency (s)</span>
                  <input type="text" defaultValue="30" disabled={isCurrentDisabled} className="bg-transparent border-none text-sm font-bold text-foreground focus:outline-none w-full" />
                </div>
              </>
            )}

            {/* OCO Fields */}
            {orderType === 'OCO' && (
              <>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">TP Price</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">SL Trigger Price</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">SL Limit Price</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
              </>
            )}

            {/* Trigger Fields */}
            {orderType === 'Trigger' && (
              <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                <span className="text-[10px] text-muted-foreground">Trigger Price</span>
                <div className="flex items-center justify-between">
                  <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                  <span className="text-xs font-bold text-foreground">USDT</span>
                </div>
              </div>
            )}

            {/* TP/SL Fields */}
            {orderType === 'TP/SL' && (
              <>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Take Profit Price</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Stop Loss Price</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
              </>
            )}

            {/* Trailing Stop Fields */}
            {orderType === 'Trailing Stop' && (
              <>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Callback Rate (%)</span>
                  <input type="text" defaultValue="1" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Activation Price (Optional)</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="Market Price" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">USDT</span>
                  </div>
                </div>
              </>
            )}

            {/* Iceberg Fields */}
            {orderType === 'Iceberg' && (
              <>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Total Quantity</span>
                  <div className="flex items-center justify-between">
                    <input 
                      type="text" 
                      placeholder="0" 
                      value={amount}
                      disabled={isCurrentDisabled}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" 
                    />
                    <span className="text-xs font-bold text-foreground">{displayBaseSymbol}</span>
                  </div>
                </div>
                <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1">
                  <span className="text-[10px] text-muted-foreground">Visible Quantity (Tip)</span>
                  <div className="flex items-center justify-between">
                    <input type="text" placeholder="0" disabled={isCurrentDisabled} className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full" />
                    <span className="text-xs font-bold text-foreground">{displayBaseSymbol}</span>
                  </div>
                </div>
              </>
            )}

            {/* Common Fields (Price, Amount, Total) */}
            {orderType !== 'Market' && orderType !== 'TWAP' && (
              <div className={`bg-muted/30 border rounded-md p-2 flex flex-col gap-1 group transition-colors ${priceError ? 'border-destructive' : 'border-border/50 focus-within:border-primary'}`}>
                <span className="text-[10px] text-muted-foreground">Price</span>
                <div className="flex items-center justify-between">
                  <input 
                    type="text" 
                    value={price}
                    disabled={isCurrentDisabled}
                    onChange={(e) => setPrice(e.target.value)}
                    className={`bg-transparent border-none text-base font-bold focus:outline-none w-full ${priceError ? 'text-destructive' : 'text-foreground'}`}
                  />
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold ${priceError ? 'text-destructive' : 'text-foreground'}`}>USDT</span>
                    <div className="flex flex-col border-l border-border/50 pl-2">
                      <ChevronUp size={12} className={`cursor-pointer hover:text-primary ${isCurrentDisabled ? 'pointer-events-none opacity-30' : ''}`} onClick={() => !isCurrentDisabled && setPrice((parseFloat(price) + 0.01).toFixed(2))} />
                      <ChevronDown size={12} className={`cursor-pointer hover:text-primary ${isCurrentDisabled ? 'pointer-events-none opacity-30' : ''}`} onClick={() => !isCurrentDisabled && setPrice((parseFloat(price) - 0.01).toFixed(2))} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Price Buttons */}
            {orderType !== 'Market' && orderType !== 'TWAP' && (
              <div className="grid grid-cols-5 gap-1">
                {['Last', 'Ask', 'Bid', '-1%', '+1%'].map(label => (
                  <button key={label} disabled={isCurrentDisabled} className="bg-muted/50 hover:bg-muted py-1.5 rounded text-[10px] font-medium text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* Price display for Instant (Market) */}
            {orderType === 'Market' && (
              <div className={`bg-muted/30 border rounded-md p-2 flex flex-col gap-1 transition-colors ${priceError ? 'border-destructive' : 'border-border/50'}`}>
                <span className="text-[10px] text-muted-foreground">{language === 'en' ? 'Price' : '价格'}</span>
                <div className="flex items-center justify-between">
                  <span className={`text-base font-bold ${priceError ? 'text-destructive' : 'text-foreground'}`}>{isPriceSuspended ? '--' : marketPrice}</span>
                  <span className={`text-xs font-bold ${priceError ? 'text-destructive' : 'text-foreground'}`}>USDT</span>
                </div>
              </div>
            )}

            {/* Amount/Quantity Input */}
            {orderType !== 'TWAP' && orderType !== 'Iceberg' && (
              <div className={`bg-muted/30 border rounded-md p-2 flex flex-col gap-1 group/amount transition-colors ${amountError ? 'border-destructive' : 'border-border/50 focus-within:border-primary'}`}>
                <div className="flex items-center justify-between relative">
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1 group-hover/amount:text-foreground transition-colors">
                    {orderType === 'Market' ? 'Total' : 'Amount'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  {/* Amount Input */}
                  <input 
                    type="text" 
                    placeholder={'0'} 
                    value={amount}
                    disabled={isCurrentDisabled}
                    onChange={(e) => setAmount(e.target.value)}
                    className={`bg-transparent border-none text-base font-bold focus:outline-none w-full placeholder:text-muted-foreground/30 ${amountError ? 'text-destructive' : 'text-foreground'}`}
                  />
                  <div className="relative group/unit">
                    <span className={`text-xs font-bold transition-colors hover:text-primary ${amountError ? 'text-destructive' : 'text-foreground'}`}>
                      {currentSymbol.includes('ps') ? (orderType === 'Market' ? 'USDT' : displayBaseSymbol + '1') : (orderType === 'Market' ? 'USDT' : displayBaseSymbol)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Total Input (for non-market, non-twap) */}
            {orderType !== 'Market' && orderType !== 'TWAP' && (
              <div className="bg-muted/30 border border-border/50 rounded-md p-2 flex flex-col gap-1 group focus-within:border-primary transition-colors">
                <span className="text-[10px] text-muted-foreground">Total</span>
                <div className="flex items-center justify-between">
                  <input 
                    type="text" 
                    value={total}
                    readOnly
                    disabled={isCurrentDisabled}
                    className="bg-transparent border-none text-base font-bold text-foreground focus:outline-none w-full"
                  />
                  <span className="text-xs font-bold text-foreground">
                    {currentSymbol.includes('ps') ? 'USDT' : 'USDT'}
                  </span>
                </div>
              </div>
            )}

            {/* Options */}
            <div className="flex items-center justify-between mt-1">
              <div 
                className="flex items-center gap-2 cursor-pointer group relative"
                onClick={() => setPostOnly(!postOnly)}
              >
                <div className={`w-3.5 h-3.5 border rounded-sm flex items-center justify-center transition-colors ${postOnly ? 'bg-primary border-primary' : 'border-muted-foreground group-hover:border-primary'}`}>
                  {postOnly && <div className="w-2 h-2 bg-white rounded-[1px]" />}
                </div>
                <span className="text-[11px] text-muted-foreground border-b border-dotted border-muted-foreground">Post only</span>
                <Info size={12} className="text-muted-foreground/50 ml-0.5" />
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-0 mb-2 w-64 p-3 bg-[#1e2329] border border-border rounded shadow-2xl text-[11px] leading-relaxed hidden group-hover:block z-[300] text-foreground">
                  {language === 'en' 
                    ? "A Post-Only order ensures that your order is added to the order book and does not match with a pre-existing order. This guarantees you will be a 'maker' and receive the maker fee."
                    : "Post-only（只做 Maker）订单确保您的订单进入订单簿而不会立即与已有订单成交。这保证您始终作为 Maker 成交并享受 Maker 手续费。"}
                </div>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground cursor-pointer hover:text-foreground">
                TIF <span className="text-foreground font-medium">GTC</span> <ChevronDown size={12} />
              </div>
            </div>

            {/* Account Info */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground border-b border-dotted border-muted-foreground">Available</span>
                <div className="flex items-center gap-1">
                  <span className="text-foreground font-medium">{availableBalance}</span>
                  <Plus size={12} className="text-foreground cursor-pointer" />
                </div>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground">Max buy</span>
                <span className="text-foreground font-medium">{maxBuy} {currentSymbol.includes('ps') ? displayBaseSymbol + '1' : displayBaseSymbol}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-muted-foreground border-b border-dotted border-muted-foreground">Est. fee</span>
                <span className="text-foreground font-medium">{estFee} USDT</span>
              </div>
            </div>

            {/* Action Button */}
            <Button 
              onClick={handleAction}
              disabled={isCurrentDisabled}
              className={`w-full h-11 text-sm font-bold mt-2 ${side === 'buy' ? 'bg-primary hover:bg-primary/90' : 'bg-destructive hover:bg-destructive/90'} text-white disabled:opacity-30 disabled:cursor-not-allowed`}
            >
              {isCurrentDisabled 
                ? (language === 'en' ? 'Trading Suspended' : '暂停交易') 
                : `${side === 'buy' ? (language === 'en' ? 'Buy' : '买入') : (language === 'en' ? 'Sell' : '卖出')} ${currentSymbol.includes('ps') ? displayBaseSymbol + '1' : displayBaseSymbol}`
              }
            </Button>
            
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground justify-center mt-1">
              <span className="text-primary">%</span> Fee level
            </div>
          </div>
        </div>
      </ScrollArea>
      <UnifiedAccount />
    </div>
  );
};
