import React, { useState, useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { ChevronDown, Maximize2, Copy, Calendar, MoreHorizontal } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { useOrderStore } from '../lib/store';
import { tokenData, getGenericTokenInfo } from '../lib/tokenData';
import { cryptoTokens, stockTokens } from '../lib/constants';

export const BottomTabs = () => {
  const { orders, cancelOrder, language, currentSymbol, balances, frozenBalances } = useOrderStore();
  const [activeTab, setActiveTab] = useState('info');
  const [activeSubTab, setActiveSubTab] = useState('limit');
  const [currentOnly, setCurrentOnly] = useState(false);

  const baseSymbol = currentSymbol.split('/')[0];

  const currentAssetData = useMemo(() => {
    // Start with core assets
    const coreTokens = ['USDT', 'BTC', 'ETH', 'SOL', 'TON'];
    const allTokensFromConstants = [...cryptoTokens, ...stockTokens];
    
    const assets = coreTokens.map(token => {
      const balance = balances[token] || 0;
      const frozen = frozenBalances[token] || 0;
      const net = balance - frozen;
      
      // Get price
      let tokenPrice = 0;
      if (token === 'USDT') {
        tokenPrice = 1;
      } else {
        const info = allTokensFromConstants.find(t => t.ticker.startsWith(token));
        tokenPrice = parseFloat(info?.price || '0');
        // If current symbol matches, use live price
        if (currentSymbol.startsWith(token)) {
          tokenPrice = parseFloat(useOrderStore.getState().price);
        }
      }

      return {
        token,
        type: 'Crypto',
        equity: balance.toLocaleString(undefined, { minimumFractionDigits: 4 }),
        equityUSDT: (balance * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        balance: net.toLocaleString(undefined, { minimumFractionDigits: 4 }),
        balanceUSDT: (net * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        frozen: frozen.toLocaleString(undefined, { minimumFractionDigits: 4 }),
        frozenUSDT: (frozen * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        pnl: '0.0000'
      };
    });

    // Add any RWA/Security tokens with balance
    Object.entries(balances).forEach(([token, amount]) => {
      if (!coreTokens.includes(token) && amount !== 0) {
        const frozen = frozenBalances[token] || 0;
        const net = amount - frozen;
        
        const info = allTokensFromConstants.find(t => t.ticker.startsWith(token));
        let tokenPrice = parseFloat(info?.price || '0');
        if (currentSymbol.startsWith(token)) {
          tokenPrice = parseFloat(useOrderStore.getState().price);
        }

        assets.push({
          token,
          type: 'RWA',
          equity: amount.toLocaleString(undefined, { minimumFractionDigits: 4 }),
          equityUSDT: (amount * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          balance: net.toLocaleString(undefined, { minimumFractionDigits: 4 }),
          balanceUSDT: (net * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          frozen: frozen.toLocaleString(undefined, { minimumFractionDigits: 4 }),
          frozenUSDT: (frozen * tokenPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          pnl: '0.0000'
        });
      }
    });

    return assets;
  }, [balances, frozenBalances, currentSymbol]);

  const info = tokenData[currentSymbol] || getGenericTokenInfo(currentSymbol, language);
  const t = info[language] || info;

  const filteredOrders = currentOnly ? orders.filter(o => o.symbol === currentSymbol) : orders;
  const openOrders = filteredOrders.filter(o => o.status === 'open');
  const orderHistory = filteredOrders.filter(o => o.status !== 'open');

  const renderTokenInfo = () => (
    <div className="space-y-8 max-w-5xl">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-foreground">{language === 'en' ? 'Token Info' : '代币信息'}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground mt-2">
          {t.description.replace(/ps/g, '1')}
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">{language === 'en' ? 'Core Data' : '核心数据'}</h4>
        <div className="grid grid-cols-4 gap-y-4 gap-x-8">
          {Object.entries(t.core).map(([key, val]: [string, any]) => (
            <div key={key} className="space-y-1">
              <div className="text-[10px] uppercase text-muted-foreground">
                {language === 'en' ? key.replace(/([A-Z])/g, ' $1').trim() : val.split(' ')[0]}
              </div>
              <div className="text-xs font-medium text-foreground">
                {language === 'en' ? val.toString().replace(/ps/g, '1') : val.split(' ').slice(1).join(' ').replace(/ps/g, '1')}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">{language === 'en' ? 'Stock Info' : '股票信息'}</h4>
        
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-muted-foreground">{language === 'en' ? 'Price Data' : '价格数据'}</h5>
          <div className="grid grid-cols-4 gap-y-4 gap-x-8">
            {Object.entries(t.stock.price).map(([key, val]: [string, any]) => (
              <div key={key} className="space-y-1">
                <div className="text-[10px] uppercase text-muted-foreground">
                  {language === 'en' ? key.replace(/([A-Z])/g, ' $1').trim() : val.split(' ')[0]}
                </div>
                <div className="text-xs font-medium text-foreground">
                  {language === 'en' ? val.toString().replace(/ps/g, '1') : val.split(' ').slice(1).join(' ').replace(/ps/g, '1')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="text-xs font-bold text-muted-foreground">{language === 'en' ? 'Financial Data' : '财务数据'}</h5>
          <div className="grid grid-cols-4 gap-y-4 gap-x-8">
            {Object.entries(t.stock.financial).map(([key, val]: [string, any]) => (
              <div key={key} className="space-y-1">
                <div className="text-[10px] uppercase text-muted-foreground">
                  {language === 'en' ? key.replace(/([A-Z])/g, ' $1').trim() : val.split(' ')[0]}
                </div>
                <div className="text-xs font-medium text-foreground">
                  {language === 'en' ? val.toString().replace(/ps/g, '1') : val.split(' ').slice(1).join(' ').replace(/ps/g, '1')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="text-xs font-bold text-muted-foreground">{language === 'en' ? 'Company Profile' : '公司概况'}</h5>
          <div className="grid grid-cols-2 gap-8 mb-4">
            <div className="space-y-1">
              <div className="text-[10px] uppercase text-muted-foreground">{language === 'en' ? 'Industry' : '行业'}</div>
              <div className="text-xs font-medium text-foreground">
                {language === 'en' ? t.stock.profile.industry : t.stock.profile.industry}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] uppercase text-muted-foreground">{language === 'en' ? 'Headquarters' : '总部'}</div>
              <div className="text-xs font-medium text-foreground">
                {language === 'en' ? t.stock.profile.hq : t.stock.profile.hq}
              </div>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t.stock.profile.desc.replace(/ps/g, '1')}
          </p>
        </div>
      </div>

      {t.stock.corporateActions && (
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">{language === 'en' ? 'Corporate Actions' : '公司行动'}</h4>
          <div className="border border-border/50 rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="border-none hover:bg-transparent h-8">
                    <TableHead className="text-[10px] uppercase font-bold">{language === 'en' ? 'Type' : '类型'}</TableHead>
                    <TableHead className="text-[10px] uppercase font-bold">{language === 'en' ? 'Date' : '日期'}</TableHead>
                    <TableHead className="text-[10px] uppercase font-bold text-right">{language === 'en' ? 'Ratio/Amount' : '比例/金额'}</TableHead>
                    <TableHead className="text-[10px] uppercase font-bold text-right">{language === 'en' ? 'Status' : '状态'}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.stock.corporateActions.map((action: any, index: number) => (
                    <TableRow key={index} className="border-border/30 hover:bg-muted/20 h-9">
                      <TableCell className="text-xs font-medium">{action.type}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{action.date}</TableCell>
                      <TableCell className="text-xs text-right font-medium">{action.ratio}</TableCell>
                      <TableCell className="text-xs text-right text-primary">{action.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </div>
    );

  const renderFilterBar = (isHistory = false) => (
    <div className="flex items-center gap-4 py-2 px-1 border-b border-border/50">
      <div className="flex bg-muted/50 rounded p-0.5">
        <button 
          onClick={() => setActiveSubTab('limit')}
          className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${activeSubTab === 'limit' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Limit | Market {isHistory ? '' : `(${openOrders.length})`}
        </button>
        <button 
          onClick={() => setActiveSubTab('tpsl')}
          className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${activeSubTab === 'tpsl' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >
          TP/SL (0)
        </button>
        <button 
          onClick={() => setActiveSubTab('trigger')}
          className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${activeSubTab === 'trigger' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Trigger order (0)
        </button>
      </div>

      <div className="h-4 w-px bg-border mx-1" />

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground cursor-pointer bg-muted/30 px-2 py-1 rounded border border-border/50 hover:bg-muted/50">
          {isHistory ? 'All names' : 'All trade types'} <ChevronDown size={12} />
        </div>
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground cursor-pointer bg-muted/30 px-2 py-1 rounded border border-border/50 hover:bg-muted/50">
          All sides <ChevronDown size={12} />
        </div>
        {isHistory && (
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground bg-muted/30 px-2 py-1 rounded border border-border/50">
            <span>2026-04-09</span>
            <span>→</span>
            <span>2026-04-15</span>
            <Calendar size={12} />
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Checkbox 
          id="current-only" 
          className="w-3.5 h-3.5" 
          checked={currentOnly}
          onCheckedChange={(checked) => setCurrentOnly(!!checked)}
        />
        <label htmlFor="current-only" className="text-[11px] text-muted-foreground cursor-pointer">Current only</label>
      </div>
    </div>
  );

  const renderOpenOrdersTable = () => (
    <Table>
      <TableHeader>
        <TableRow className="border-none hover:bg-transparent">
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">Name</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">Side</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">
            <div className="flex items-center gap-1">Order time <ChevronDown size={10} /></div>
          </TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Avg. fill price</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order price</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">IV</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Filled amount</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Amount</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">TP/SL</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Reduce only</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Post only</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">TIF</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order status</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order ID</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order source</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Operator</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Account</TableHead>
          <TableHead className="text-[10px] text-primary font-medium h-8 text-right cursor-pointer hover:underline">Cancel all</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {openOrders.length === 0 ? (
          <TableRow className="border-none hover:bg-transparent">
            <TableCell colSpan={18} className="text-center py-12 text-muted-foreground text-xs">
              No orders found
            </TableCell>
          </TableRow>
        ) : (
          openOrders.map((order) => (
            <TableRow key={order.id} className="border-none hover:bg-muted/30 h-10 group">
              <TableCell className="text-[11px] font-medium py-2">{order.symbol}</TableCell>
              <TableCell className={`text-[11px] font-bold py-2 ${order.side === 'buy' ? 'text-primary' : 'text-destructive'}`}>
                {order.side.charAt(0).toUpperCase() + order.side.slice(1)}
              </TableCell>
              <TableCell className="text-[11px] py-2 text-muted-foreground">
                {new Date(order.timestamp).toISOString().split('T')[0]} {new Date(order.timestamp).toLocaleTimeString([], { hour12: false })}
              </TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">--</TableCell>
              <TableCell className="text-[11px] text-right py-2 font-medium">{order.price}</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">--</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">--</TableCell>
              <TableCell className="text-[11px] text-right py-2 font-medium">{order.amount} {order.symbol.split('/')[0]}</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">--</TableCell>
              <TableCell className="text-[11px] text-right py-2">No</TableCell>
              <TableCell className="text-[11px] text-right py-2">No</TableCell>
              <TableCell className="text-[11px] text-right py-2">GTC</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-foreground">Pending</TableCell>
              <TableCell className="text-[11px] text-right py-2">
                <div className="flex items-center justify-end gap-1 text-muted-foreground">
                  {order.id.substring(0, 6)}... <Copy size={10} className="cursor-pointer hover:text-foreground" />
                </div>
              </TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">Web</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">hudson(5901)</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">20080315...</TableCell>
              <TableCell className="text-right py-2">
                <button 
                  onClick={() => cancelOrder(order.id)}
                  className="bg-muted/50 hover:bg-muted text-[10px] px-2 py-1 rounded transition-colors"
                >
                  Cancel order
                </button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  const renderOrderHistoryTable = () => (
    <Table>
      <TableHeader>
        <TableRow className="border-none hover:bg-transparent">
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">Name</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">Side</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8">
            <div className="flex items-center gap-1">Order time <ChevronDown size={10} /></div>
          </TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Avg. fill price</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order price</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Filled amount</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Amount</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Fee</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">PnL</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Reduce only</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Post only</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">TIF</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order status</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order ID</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Order source</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Operator</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Account</TableHead>
          <TableHead className="text-[10px] text-muted-foreground font-normal h-8 text-right">Operation</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orderHistory.length === 0 ? (
          <TableRow className="border-none hover:bg-transparent">
            <TableCell colSpan={18} className="text-center py-12 text-muted-foreground text-xs">
              No history found
            </TableCell>
          </TableRow>
        ) : (
          orderHistory.map((order) => (
            <TableRow key={order.id} className="border-none hover:bg-muted/30 h-10">
              <TableCell className="text-[11px] font-medium py-2">{order.symbol}</TableCell>
              <TableCell className={`text-[11px] font-bold py-2 ${order.side === 'buy' ? 'text-primary' : 'text-destructive'}`}>
                {order.side.charAt(0).toUpperCase() + order.side.slice(1)}
              </TableCell>
              <TableCell className="text-[11px] py-2 text-muted-foreground">
                {new Date(order.timestamp).toISOString().split('T')[0]} {new Date(order.timestamp).toLocaleTimeString([], { hour12: false })}
              </TableCell>
              <TableCell className="text-[11px] text-right py-2 font-medium">{order.price === 'Market' ? '489.00' : order.price}</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">{order.price === 'Market' ? 'Market price' : order.price}</TableCell>
              <TableCell className="text-[11px] text-right py-2 font-medium">{order.amount} {order.symbol.split('/')[0]}</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">{order.total} USDT</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">-0.0001 {order.symbol.split('/')[0]}</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">--</TableCell>
              <TableCell className="text-[11px] text-right py-2">No</TableCell>
              <TableCell className="text-[11px] text-right py-2">No</TableCell>
              <TableCell className="text-[11px] text-right py-2">GTC</TableCell>
              <TableCell className={`text-[11px] text-right py-2 ${order.status === 'filled' ? 'text-primary' : 'text-muted-foreground'}`}>
                {order.status === 'filled' ? 'Filled' : 'Cancelled'}
              </TableCell>
              <TableCell className="text-[11px] text-right py-2">
                <div className="flex items-center justify-end gap-1 text-muted-foreground">
                  {order.id.substring(0, 6)}... <Copy size={10} className="cursor-pointer hover:text-foreground" />
                </div>
              </TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">Web</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">hudson(5901)</TableCell>
              <TableCell className="text-[11px] text-right py-2 text-muted-foreground">20080315...</TableCell>
              <TableCell className="text-right py-2">
                <button className="bg-muted/50 hover:bg-muted text-[10px] px-2 py-1 rounded transition-colors">
                  View
                </button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="flex-1 flex flex-col bg-background border-t border-border">
      <Tabs defaultValue="info" className="flex-1 flex flex-col">
        <div className="h-10 border-b border-border flex items-center px-2 justify-between shrink-0 overflow-x-auto scrollbar-hide">
          <TabsList className="h-full bg-transparent p-0 gap-4 shrink-0">
            <TabsTrigger value="info" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Token Info' : '代币信息'}</TabsTrigger>
            <TabsTrigger value="position" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Positions' : '仓位'} (0)</TabsTrigger>
            <TabsTrigger value="open" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Open orders' : '当前委托'} ({openOrders.length})</TabsTrigger>
            <TabsTrigger value="history" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Order history' : '历史委托'}</TabsTrigger>
            <TabsTrigger value="trade" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Trade history' : '成交历史'}</TabsTrigger>
            <TabsTrigger value="transactions" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Transactions' : '资金流水'}</TabsTrigger>
            <TabsTrigger value="assets" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 text-xs">{language === 'en' ? 'Assets' : '资产'}</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MoreHorizontal size={14} className="cursor-pointer hover:text-foreground" />
            <Maximize2 size={14} className="cursor-pointer hover:text-foreground" />
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-visible">
          <div className="p-0 flex flex-col min-w-[1200px]">
            <TabsContent value="info" className="m-0 p-6">
              {renderTokenInfo()}
            </TabsContent>

            <TabsContent value="open" className="m-0 flex flex-col">
              {renderFilterBar()}
              <div className="p-1">
                {renderOpenOrdersTable()}
              </div>
            </TabsContent>
            
            <TabsContent value="history" className="m-0 flex flex-col">
              {renderFilterBar(true)}
              <div className="p-1">
                {renderOrderHistoryTable()}
              </div>
            </TabsContent>

            <TabsContent value="assets" className="m-0 p-4">
              <Table>
                <TableHeader>
                  <TableRow className="border-none hover:bg-transparent">
                    <TableHead className="text-[10px] uppercase h-8 text-left">Token</TableHead>
                    <TableHead className="text-[10px] uppercase h-8 text-left">Type</TableHead>
                    <TableHead className="text-[10px] uppercase h-8 text-right">Total</TableHead>
                    <TableHead className="text-[10px] uppercase h-8 text-right">Available</TableHead>
                    <TableHead className="text-[10px] uppercase h-8 text-right">Frozen</TableHead>
                    <TableHead className="text-[10px] uppercase h-8 text-right">Unrealized pnl</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentAssetData.map((asset, i) => (
                    <TableRow key={i} className="border-none hover:bg-muted/50 h-auto">
                      <TableCell className="text-xs font-medium py-3 text-left">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-muted rounded-full flex items-center justify-center text-[8px]">{asset.token[0]}</div>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5 leading-none">
                              <span>{asset.token.includes('ps') ? asset.token.replace('ps', '') : asset.token}</span>
                              {asset.token.includes('ps') && (
                                <span className="text-[10px] text-muted-foreground font-normal">
                                  {asset.token.replace('ps', '')}1
                                </span>
                              )}
                            </div>
                            {!asset.token.includes('ps') && (
                              <span className="text-[10px] text-muted-foreground font-normal">
                                 {stockTokens.find(t => t.ticker.startsWith(asset.token))?.name || ''}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground py-3 text-left">{asset.type}</TableCell>
                      <TableCell className="text-xs text-right py-3">
                        <div className="flex flex-col items-end">
                          <span className="font-medium text-foreground">{asset.equity}</span>
                          <span className="text-[10px] text-muted-foreground mt-0.5 whitespace-nowrap font-normal">
                            ≈ {asset.equityUSDT} USDT
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-right py-3">
                        <div className="flex flex-col items-end text-muted-foreground">
                          <span className="font-medium text-foreground">{asset.balance}</span>
                          <span className="text-[10px] mt-0.5 whitespace-nowrap font-normal">≈ {asset.balanceUSDT} USDT</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-right py-3">
                        <div className="flex flex-col items-end text-muted-foreground">
                          <span className="font-medium text-foreground">{asset.frozen}</span>
                          <span className="text-[10px] mt-0.5 whitespace-nowrap font-normal">≈ {asset.frozenUSDT} USDT</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-right py-3 text-primary">{asset.pnl}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
};
