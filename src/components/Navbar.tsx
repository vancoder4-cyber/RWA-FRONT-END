import React, { useState } from 'react';
import { 
  Search, 
  Moon, 
  Globe, 
  Download, 
  Settings, 
  Bell, 
  User, 
  ChevronDown,
  LayoutGrid,
  TrendingUp,
  Zap,
  PieChart,
  Repeat,
  Wallet,
  Coins,
  X,
  Eye,
  EyeOff,
  ArrowRightLeft,
  ChevronRight,
  UserCircle,
  ChevronUp,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useOrderStore } from '../lib/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { stockTokens } from '../lib/constants';

export const Navbar = () => {
  const [isCryptoOpen, setIsCryptoOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activeAccountTab, setActiveAccountTab] = useState('trading');
  const { language, setLanguage, balances, frozenBalances } = useOrderStore();

  const [isAssetsVisible, setIsAssetsVisible] = useState(true);

  const getNetBalance = (token: string) => {
    return ((balances[token] || 0) - (frozenBalances[token] || 0)).toFixed(8);
  };

  const getTotalBalance = () => {
    let total = 0;
    Object.entries(balances).forEach(([token, amount]) => {
      let price = 0;
      if (token === 'USDT') price = 1;
      else if (token === 'BTC') price = 65000;
      else if (token === 'ETH') price = 3500;
      else if (token === 'SOL') price = 150;
      else if (token === 'TON') price = 1.304;
      else if (token.includes('ps')) price = 488.91; // Stock token price
      
      total += (amount || 0) * price;
    });
    return total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const renderAccountUI = () => {
    return (
      <div className="fixed inset-0 bg-[#0b0e11] z-[1000] flex flex-col overflow-hidden animate-in fade-in duration-200 text-foreground">
      {/* Top Navbar Copy */}
      <div className="h-12 border-b border-border flex items-center justify-between px-4 bg-background shrink-0">
        <div className="flex items-center gap-6">
          <div 
            className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80"
            onClick={() => setIsAccountOpen(false)}
          >
            <span className="font-bold text-xl tracking-tight text-white">XCOIN</span>
            <div className="bg-[#B0E0E6] text-black text-[9px] font-bold px-1.5 py-0.5 rounded ml-0.5 uppercase">Test</div>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <span>Crypto</span>
            <span>Securities</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
          <Moon size={18} />
          <Globe size={18} />
          <Download size={18} />
          <Bell size={18} />
          <User size={18} className="text-foreground" />
          <Button size="sm" className="bg-[#2b3139] hover:bg-[#363c44] text-foreground h-8">Deposit</Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[280px] border-r border-border bg-[#0b0e11] flex flex-col shrink-0">
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-1">
              <div className="flex items-center justify-between px-3 py-3 text-sm font-medium text-foreground">
                <div className="flex items-center gap-3">
                  <PieChart size={18} className="text-muted-foreground" />
                  Assets
                </div>
                <ChevronUp size={14} className="text-muted-foreground" />
              </div>
              
              <div className="space-y-1">
                <div className="pl-11 pr-4 py-2 text-[13px] text-muted-foreground hover:text-foreground cursor-pointer">Asset overview</div>
                <div className="pl-11 pr-4 py-2 flex items-center justify-between text-[13px] text-foreground font-medium cursor-pointer">
                  Crypto <ChevronUp size={14} />
                </div>
                <div 
                  className={`pl-14 pr-4 py-2 text-[13px] cursor-pointer transition-colors ${activeAccountTab === 'trading' ? 'text-foreground bg-[#1e2329] rounded-md font-medium' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => setActiveAccountTab('trading')}
                >
                  Trading account
                </div>
                <div 
                  className={`pl-14 pr-4 py-2 text-[13px] transition-colors opacity-40 cursor-not-allowed`}
                >
                  Funding account
                </div>
                <div className="pl-11 pr-4 py-2 text-[13px] text-muted-foreground hover:text-foreground cursor-pointer">Securities</div>
              </div>

              <div className="flex items-center justify-between px-3 py-4 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer group mt-2">
                <div className="flex items-center gap-3">
                  <LayoutGrid size={18} />
                  Orders
                </div>
                <ChevronDown size={14} />
              </div>

              <div className="flex items-center justify-between px-3 py-4 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer mt-1">
                <div className="flex items-center gap-3">
                  <User size={18} />
                  User center
                </div>
                <ChevronDown size={14} />
              </div>

              <div className="flex items-center justify-between px-3 py-4 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer mt-1">
                <div className="flex items-center gap-3">
                  <Repeat size={18} />
                  Accounts
                </div>
                <ChevronDown size={14} />
              </div>

              <div className="flex items-center gap-3 px-3 py-4 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
                <UserCircle size={18} />
                Team
              </div>

              <div className="flex items-center gap-3 px-3 py-4 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
                <Zap size={18} />
                Refer friends
              </div>
            </div>
          </ScrollArea>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden bg-[#0b0e11] flex flex-col">
          <ScrollArea className="flex-1">
            <div className="pl-0 pt-12 pr-12 w-full space-y-24">
              {activeAccountTab === 'funding' ? (
                <>
                  {/* Former Trading content now labeled Funding */}
                  <div className="pl-8 flex items-start justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[13px] font-bold text-muted-foreground/80">
                        Funding account balance
                        <div className="flex items-center gap-1 ml-4 text-muted-foreground hover:text-foreground cursor-pointer bg-[#1e2329] px-2 py-0.5 rounded text-[11px] border border-border/50 transition-colors">
                          <LayoutGrid size={12} /> All accounts (9) <ChevronDown size={12} />
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setIsAssetsVisible(!isAssetsVisible)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {isAssetsVisible ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-bold tracking-tight text-white font-sans">
                            {isAssetsVisible ? getTotalBalance() : '******'}
                          </span>
                          <span className="text-xl text-muted-foreground font-medium">USDT</span>
                          <ChevronDown size={20} className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors ml-1" />
                        </div>
                      </div>
                    </div>
                    <Button className="bg-[#2b3139] hover:bg-[#363c44] text-foreground font-bold px-8 py-5 gap-2 rounded-lg shadow-sm">
                      <ArrowRightLeft size={16} /> Transfer
                    </Button>
                  </div>

                  {/* 2.2 Distribution & Balance List */}
                  <div className="space-y-8">
                    <Tabs defaultValue="crypto" className="w-full">
                      <div className="pl-8 space-y-6">
                        <h3 className="text-2xl font-bold">Asset distribution</h3>
                        
                        {/* Navigation Bar & Search in one row */}
                        <div className="flex items-center justify-between w-full">
                          <TabsList className="bg-transparent p-0 h-9 items-center rounded-none w-fit border-none gap-2">
                            <TabsTrigger 
                              value="crypto" 
                              className="px-6 h-full rounded-md text-[13px] font-bold transition-all data-[state=active]:bg-[#2b3139] data-[state=active]:text-foreground data-[state=active]:shadow-none border-none hover:text-foreground"
                            >
                              Crypto
                            </TabsTrigger>
                            <TabsTrigger 
                              value="fiat" 
                              className="px-6 h-full rounded-md text-[13px] font-bold transition-all data-[state=active]:bg-[#2b3139] data-[state=active]:text-foreground data-[state=active]:shadow-none border-none opacity-40 hover:opacity-100"
                            >
                              Fiat
                            </TabsTrigger>
                            <TabsTrigger 
                              value="rwa" 
                              className="px-6 h-full rounded-md text-[13px] font-bold transition-all data-[state=active]:bg-[#2b3139] data-[state=active]:text-foreground data-[state=active]:shadow-none border-none hover:text-foreground"
                            >
                              RWA
                            </TabsTrigger>
                          </TabsList>

                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 bg-[#1e2329] px-3 py-1.5 rounded-md border border-border/50 text-xs text-muted-foreground w-64 group focus-within:border-primary transition-colors">
                              <Search size={14} className="group-focus-within:text-primary transition-colors" />
                              <input type="text" placeholder="Search" className="bg-transparent border-none outline-none w-full placeholder:text-muted-foreground/50" />
                            </div>
                            <label className="flex items-center gap-2 text-[13px] text-muted-foreground cursor-pointer select-none group">
                              <input type="checkbox" className="hidden" />
                              <div className="w-4 h-4 border border-border group-hover:border-primary rounded bg-transparent flex items-center justify-center transition-colors">
                                <div className="w-2 h-2 bg-primary rounded-sm opacity-0 group-hover:opacity-20 transition-opacity" />
                              </div>
                              Hide low-value assets
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#0b0e11] flex flex-col items-start w-full mt-64">
                        <TabsContent value="crypto" className="m-0 space-y-10 outline-none w-full">
                          {/* Earnings Card (Stats Row) */}
                          <div className="flex items-center justify-between border border-border/50 rounded-xl py-6 pr-6 w-full bg-[#161a1e]/30">
                            <div className="flex gap-20 pl-[31px]">
                              <div>
                                <div className="text-xs text-muted-foreground mb-2 flex items-center gap-1 border-b border-dotted border-muted-foreground w-fit cursor-help">
                                  Flexible Savings
                                </div>
                                <div className="text-xl font-bold">0.00 USDT</div>
                              </div>
                              <div>
                                <div className="text-xs text-muted-foreground mb-2 font-medium">Cumulative earnings</div>
                                <div className="text-xl font-bold flex items-center gap-1">
                                  USDT <Info size={14} className="text-muted-foreground" />
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-6">
                              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-10 px-6 rounded-lg transition-transform active:scale-95 shadow-lg shadow-primary/20">Manage</Button>
                              <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium underline underline-offset-4 decoration-border">View history</span>
                            </div>
                          </div>

                          {/* 3. Asset List Table */}
                          <div className="overflow-x-auto w-full text-foreground/90">
                            <table className="w-full text-left text-[13px]">
                              <thead>
                                <tr className="text-muted-foreground border-b border-border/50">
                                  <th className="pl-8 pr-4 py-3 font-normal pb-4">Assets</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">Token equity</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">Balance</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">Borrowing</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">Flexible Savings</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">FS (%)</th>
                                  <th className="px-4 py-3 font-normal text-right pb-4">Action</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border/30">
                                {/* TON Row */}
                                <tr className="group hover:bg-[#1e2329]/30 transition-colors border-b border-border/20">
                                  <td className="pl-8 pr-4 py-6">
                                    <div className="flex items-center gap-3 relative">
                                      <div className="flex items-center gap-3 absolute right-full mr-3">
                                        <ChevronRight size={14} className="text-muted-foreground/60 cursor-pointer" />
                                        <div className="w-8 h-8 rounded-full bg-[#3498db] flex items-center justify-center">
                                          <span className="text-white font-bold text-xs">T</span>
                                        </div>
                                      </div>
                                      <div>
                                        <div className="font-bold flex items-center gap-1">TON <ChevronDown size={12} className="text-muted-foreground" /></div>
                                        <div className="text-xs text-muted-foreground">Ton</div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold text-base leading-tight">{(balances['TON'] || 0).toFixed(6)}</div>
                                    <div className="text-[11px] text-muted-foreground">{((balances['TON'] || 0) * 1.304).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold text-base leading-tight">{(balances['TON'] || 0).toFixed(6)}</div>
                                    <div className="text-[11px] text-muted-foreground">{((balances['TON'] || 0) * 1.304).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold">0.00000000</div>
                                    <div className="text-[10px] text-muted-foreground">0.00 USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">--</td>
                                  <td className="px-4 py-4 text-right">--</td>
                                  <td className="px-4 py-4 text-right font-medium">
                                    <span className="text-[#82c9ff] cursor-pointer hover:underline">Trade</span>
                                    <span className="mx-2 text-muted-foreground font-light">|</span>
                                    <span className="text-[#82c9ff] cursor-pointer hover:underline">Transfer</span>
                                  </td>
                                </tr>

                                {/* USDT Row */}
                                <tr className="group hover:bg-[#1e2329]/30 transition-colors border-b border-border/20">
                                  <td className="pl-8 pr-4 py-6">
                                    <div className="flex items-center gap-3 relative">
                                      <div className="flex items-center gap-3 absolute right-full mr-3">
                                        <ChevronRight size={14} className="text-muted-foreground/60 cursor-pointer" />
                                        <div className="w-8 h-8 rounded-full bg-[#00c076] flex items-center justify-center">
                                          <span className="text-white font-bold text-xs">T</span>
                                        </div>
                                      </div>
                                      <div>
                                        <div className="font-bold flex items-center gap-1">USDT <ChevronDown size={12} className="text-muted-foreground" /></div>
                                        <div className="text-xs text-muted-foreground">Tether</div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold text-base leading-tight">{(balances['USDT'] || 0).toFixed(8)}</div>
                                    <div className="text-[11px] text-muted-foreground">{(balances['USDT'] || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold text-base leading-tight">{getNetBalance('USDT')}</div>
                                    <div className="text-[11px] text-muted-foreground">{(getNetBalance('USDT'))} USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="font-bold">0.00000000</div>
                                    <div className="text-[10px] text-muted-foreground">0.00 USDT</div>
                                  </td>
                                  <td className="px-4 py-4 text-right">0.00000000</td>
                                  <td className="px-4 py-4 text-right">--</td>
                                  <td className="px-4 py-4 text-right font-medium">
                                    <span className="text-[#82c9ff] cursor-pointer hover:underline">Trade</span>
                                    <span className="mx-2 text-muted-foreground font-light">|</span>
                                    <span className="text-[#82c9ff] cursor-pointer hover:underline">Transfer</span>
                                  </td>
                                </tr>
                                
                                {/* Standard Cryptos */}
                                {['BTC', 'ETH', 'SOL'].map(token => (
                                  <tr key={token} className="group hover:bg-[#1e2329]/30 transition-colors border-b border-border/20">
                                    <td className="pl-8 pr-4 py-6">
                                      <div className="flex items-center gap-3 relative">
                                        <div className="flex items-center gap-3 absolute right-full mr-3">
                                          <ChevronRight size={14} className="text-muted-foreground/60 cursor-pointer" />
                                          <div className="w-8 h-8 rounded-full bg-[#f3ba2f] flex items-center justify-center">
                                            <span className="text-[#161a1e] font-bold text-xs">{token[0]}</span>
                                          </div>
                                        </div>
                                        <div>
                                          <div className="font-bold flex items-center gap-1">{token} <ChevronDown size={12} className="text-muted-foreground" /></div>
                                          <div className="text-xs text-muted-foreground">{token === 'BTC' ? 'Bitcoin' : token === 'ETH' ? 'Ethereum' : 'Solana'}</div>
                                        </div>
                                      </div>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                      <div className="font-bold text-base leading-tight">{(balances[token] || 0).toFixed(8)}</div>
                                      <div className="text-[11px] text-muted-foreground">{((balances[token] || 0) * (token === 'BTC' ? 65000 : token === 'ETH' ? 3500 : 150)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</div>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                      <div className="font-bold text-base leading-tight">{getNetBalance(token)}</div>
                                      <div className="text-[11px] text-muted-foreground">{((parseFloat(getNetBalance(token))) * (token === 'BTC' ? 65000 : token === 'ETH' ? 3500 : 150)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</div>
                                    </td>
                                    <td className="px-4 py-4 text-right">0.00000000</td>
                                    <td className="px-4 py-4 text-right">0.00000000</td>
                                    <td className="px-4 py-4 text-right">--</td>
                                    <td className="px-4 py-4 text-right font-medium">
                                      <span className="text-[#82c9ff] cursor-pointer hover:underline">Trade</span>
                                      <span className="mx-2 text-muted-foreground font-light">|</span>
                                      <span className="text-[#82c9ff] cursor-pointer hover:underline">Transfer</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </TabsContent>

                        <TabsContent value="fiat" className="m-0 space-y-10 outline-none w-full">
                          <div className="px-8 flex items-center justify-center h-64 text-muted-foreground text-sm border border-dashed border-border/30 rounded-xl mx-8">
                            No fiat assets found.
                          </div>
                        </TabsContent>

                        <TabsContent value="rwa" className="m-0 space-y-10 outline-none w-full">
                          <div className="px-8 flex items-center justify-center h-64 text-muted-foreground text-sm border border-dashed border-border/30 rounded-xl mx-8">
                            Click to link your RWA investment account.
                          </div>
                        </TabsContent>
                      </div>
                    </Tabs>
                  </div>
                </>
              ) : (
                <>
                  {/* Former Funding content now labeled Trading */}
                  <div className="pl-8 flex items-start justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[13px] font-bold text-muted-foreground/80">
                        Trading account balance
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setIsAssetsVisible(!isAssetsVisible)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {isAssetsVisible ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-bold tracking-tight text-white font-sans">
                            {isAssetsVisible ? getTotalBalance() : '******'}
                          </span>
                          <span className="text-xl text-muted-foreground font-medium">USDT</span>
                          <ChevronDown size={20} className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors ml-1" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button className="bg-[#2b3139] hover:bg-[#363c44] text-foreground font-bold px-6 py-5 gap-2 rounded-lg shadow-sm">
                        <ArrowRightLeft size={16} /> Transfer
                      </Button>
                      <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-5 rounded-lg shadow-lg shadow-primary/20">
                        Convert
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-8 mt-16 px-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold">Asset distribution</h3>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-[#1e2329] px-3 py-1.5 rounded-md border border-border/50 text-xs text-muted-foreground w-64 group focus-within:border-primary transition-colors">
                          <Search size={14} className="group-focus-within:text-primary transition-colors" />
                          <input type="text" placeholder="Search assets" className="bg-transparent border-none outline-none w-full placeholder:text-muted-foreground/50" />
                        </div>
                        <label className="flex items-center gap-2 text-[13px] text-muted-foreground cursor-pointer select-none group">
                          <input type="checkbox" className="hidden" />
                          <div className="w-4 h-4 border border-border group-hover:border-primary rounded bg-transparent flex items-center justify-center transition-colors">
                            <div className="w-2 h-2 bg-primary rounded-sm opacity-0 group-hover:opacity-20 transition-opacity" />
                          </div>
                          Hide zero balances
                        </label>
                      </div>
                    </div>

                    <div className="overflow-x-auto w-full text-foreground/90 border border-border/30 rounded-xl bg-[#161a1e]/20">
                      <table className="w-full text-left text-[13px]">
                        <thead>
                          <tr className="text-muted-foreground border-b border-border/50">
                            <th className="px-6 py-4 font-normal">Asset</th>
                            <th className="px-6 py-4 font-normal">Type</th>
                            <th className="px-6 py-4 font-normal text-right">Total</th>
                            <th className="px-6 py-4 font-normal text-right">Available</th>
                            <th className="px-6 py-4 font-normal text-right">Frozen</th>
                            <th className="px-6 py-4 font-normal text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/20">
                          {Object.keys(balances)
                            .filter(token => balances[token] > 0 || ['USDT', 'BTC', 'ETH', 'SOL', 'TON'].includes(token))
                            .sort((a, b) => {
                              // USDT first, then by valuation DESC
                              if (a === 'USDT') return -1;
                              if (b === 'USDT') return 1;
                              const getVal = (t: string) => (balances[t] || 0) * (
                                t === 'USDT' ? 1 : 
                                t === 'BTC' ? 65000 : 
                                t === 'ETH' ? 3500 : 
                                t === 'SOL' ? 150 : 
                                t === 'TON' ? 1.304 : 
                                t.includes('ps') ? 480 : 0
                              );
                              return getVal(b) - getVal(a);
                            })
                            .map((token) => {
                              const total = balances[token] || 0;
                              const frozen = frozenBalances[token] || 0;
                              const available = total - frozen;
                              
                              let price = 0;
                              let isRWA = token.includes('ps');
                              
                              if (token === 'USDT') price = 1;
                              else if (token === 'BTC') price = 65000;
                              else if (token === 'ETH') price = 3500;
                              else if (token === 'SOL') price = 150;
                              else if (token === 'TON') price = 1.304;
                              else if (isRWA) price = 488.91; // Default price for stock tokens
                              
                              const valuation = total * price;

                              return (
                                <tr key={token} className="hover:bg-[#1e2329]/30 transition-colors group">
                                  <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        token === 'USDT' ? 'bg-[#00c076]' : 
                                        token === 'BTC' ? 'bg-[#f3ba2f]' : 
                                        token === 'ETH' ? 'bg-[#627eea]' : 
                                        token === 'SOL' ? 'bg-[#14f195]' : 
                                        isRWA ? 'bg-[#82c9ff]' : 'bg-[#3498db]'
                                      }`}>
                                        <span className="text-white font-bold text-xs">{token[0]}</span>
                                      </div>
                                      <div>
                                        <div className="flex items-center gap-1.5">
                                          <div className="font-bold">{isRWA ? token.replace('ps', '') : token}</div>
                                          {isRWA && (
                                            <span className="text-xs text-muted-foreground font-medium">{token.replace('ps', '')}1</span>
                                          )}
                                        </div>
                                        <div className="text-xs text-muted-foreground">{
                                          isRWA ? '' : (
                                            token === 'USDT' ? 'Tether' : 
                                            token === 'BTC' ? 'Bitcoin' : 
                                            token === 'ETH' ? 'Ethereum' : 
                                            token === 'SOL' ? 'Solana' : 
                                            token === 'TON' ? 'Ton' : 'Ethereum'
                                          )
                                        }</div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-6 py-5">
                                    {isRWA ? (
                                      <span className="bg-[#82c9ff]/10 text-[#82c9ff] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#82c9ff]/20 uppercase">RWA</span>
                                    ) : (
                                      <span className="text-muted-foreground text-[10px] font-medium uppercase">Crypto</span>
                                    )}
                                  </td>
                                  <td className="px-6 py-5 text-right font-medium">
                                    <div>{total.toFixed(token === 'USDT' ? 2 : 8)}</div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5 font-normal">
                                      ≈ {valuation.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                                    </div>
                                  </td>
                                  <td className="px-6 py-5 text-right">
                                    <div>{available.toFixed(token === 'USDT' ? 2 : 8)}</div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5">
                                      ≈ {(available * price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                                    </div>
                                  </td>
                                  <td className="px-6 py-5 text-right">
                                    <div>{frozen.toFixed(token === 'USDT' ? 2 : 8)}</div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5">
                                      ≈ {(frozen * price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                                    </div>
                                  </td>
                                  <td className="px-6 py-5 text-right">
                                    <span className="text-primary hover:underline cursor-pointer font-medium">Transfer</span>
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </main>
      </div>
    </div>
  );
};

  return (
    <nav className="h-12 border-b border-border flex items-center justify-between px-4 bg-background relative z-[200]">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight text-white">XCOIN</span>
            <div className="bg-[#B0E0E6] text-black text-[9px] font-bold px-1.5 py-0.5 rounded ml-0.5 uppercase">Test</div>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium">
          <div className="relative">
            <div 
              className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors py-4"
              onMouseEnter={() => setIsCryptoOpen(true)}
              onMouseLeave={() => setIsCryptoOpen(false)}
            >
              {language === 'en' ? 'Crypto' : '加密货币'} <ChevronDown size={14} className={`transition-transform ${isCryptoOpen ? 'rotate-180' : ''}`} />
            </div>

            {isCryptoOpen && (
              <div 
                className="absolute top-full left-0 w-[320px] bg-[#161a1e] border border-border rounded-md shadow-2xl p-6 flex flex-col gap-8"
                onMouseEnter={() => setIsCryptoOpen(true)}
                onMouseLeave={() => setIsCryptoOpen(false)}
              >
                {/* Markets Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-primary">
                    <LayoutGrid size={14} /> {language === 'en' ? 'Market' : '市场'}
                  </div>
                </div>

                {/* Trade Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <TrendingUp size={14} /> {language === 'en' ? 'Trade' : '交易中心'}
                  </div>
                  <div className="space-y-4 ml-2">
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Spot & margin' : '现货 & 杠杆'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Trade digital currencies with ease' : '轻松交易数字货币'}</div>
                    </div>
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Futures' : '合约'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Trade perpetual and delivery futures with flexible leverage' : '交易永续和交割合约，灵活杠杆'}</div>
                    </div>
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Options' : '期权'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Capitalize on cryptocurrency market volatility' : '利用加密货币市场波动获利'}</div>
                    </div>
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'OTC' : '场外交易'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Supports custom multi-leg strategies and OTC' : '支持自定义多腿策略和场外交易'}</div>
                    </div>
                  </div>
                </div>

                {/* Earn Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <Coins size={14} /> {language === 'en' ? 'Earn' : '赚币中心'}
                  </div>
                  <div className="space-y-4 ml-2">
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Flexible Savings' : '活期宝'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Automatically earn interest on margin and idle crypto' : '自动赚取杠杆和闲置加密货币利息'}</div>
                    </div>
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Fixed Savings' : '定期宝'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Lock in returns, whatever the market' : '锁定收益，无论市场如何'}</div>
                    </div>
                  </div>
                </div>

                {/* RWA Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <Zap size={14} /> RWA
                  </div>
                  <div className="space-y-4 ml-2">
                    <div className="group cursor-pointer flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary" />
                        <div className="text-sm font-bold group-hover:text-primary">{language === 'en' ? 'Security Token' : '证券型代币'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground ml-3">{language === 'en' ? 'Trade compliant security tokens' : '交易合规证券型代币'}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="cursor-pointer hover:text-primary transition-colors">{language === 'en' ? 'Securities' : '证券'}</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Moon size={18} className="cursor-pointer hover:text-foreground transition-colors" />
          <div className="relative">
            <Globe 
              size={18} 
              className="cursor-pointer hover:text-foreground transition-colors" 
              onClick={() => setIsLangOpen(!isLangOpen)}
            />
            {isLangOpen && (
              <div className="absolute top-full right-0 mt-2 w-24 bg-background border border-border rounded shadow-xl z-50 py-1">
                <div 
                  className={`px-3 py-1.5 text-xs cursor-pointer hover:bg-muted ${language === 'en' ? 'text-primary font-bold' : ''}`}
                  onClick={() => {
                    setLanguage('en');
                    setIsLangOpen(false);
                  }}
                >
                  English
                </div>
                <div 
                  className={`px-3 py-1.5 text-xs cursor-pointer hover:bg-muted ${language === 'zh' ? 'text-primary font-bold' : ''}`}
                  onClick={() => {
                    setLanguage('zh');
                    setIsLangOpen(false);
                  }}
                >
                  简体中文
                </div>
              </div>
            )}
          </div>
          <Download size={18} className="cursor-pointer hover:text-foreground transition-colors" />
          <Settings size={18} className="cursor-pointer hover:text-foreground transition-colors" />
          <Bell size={18} className="cursor-pointer hover:text-foreground transition-colors" />
          <User size={18} className="cursor-pointer hover:text-foreground transition-colors" onClick={() => setIsAccountOpen(true)} />
        </div>
        <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-semibold h-8 px-4">
          {language === 'en' ? 'Deposit' : '充值'}
        </Button>
      </div>
      {isAccountOpen && renderAccountUI()}
    </nav>
  );
};
