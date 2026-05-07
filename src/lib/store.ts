import { create } from 'zustand';

export type Order = {
  id: string;
  symbol: string;
  type: string;
  side: 'buy' | 'sell';
  price: string;
  amount: string;
  total: string;
  status: 'open' | 'filled' | 'cancelled';
  timestamp: number;
};

export type SessionType = 'Pre-Market' | 'Regular' | 'After Hours' | 'Overnight' | 'Weekend';
export type Language = 'en' | 'zh';

interface OrderStore {
  orders: Order[];
  session: SessionType;
  balances: Record<string, number>;
  frozenBalances: Record<string, number>;
  language: Language;
  currentSymbol: string;
  price: string;
  selectedPrice: string | null;
  addOrder: (order: Omit<Order, 'id' | 'timestamp' | 'status' | 'symbol'>, immediateFill?: boolean) => void;
  cancelOrder: (id: string) => void;
  matchOrders: (currentMarketPrice: string) => void;
  setSession: (session: SessionType) => void;
  setLanguage: (lang: Language) => void;
  setSymbol: (symbol: string) => void;
  setPrice: (price: string) => void;
  setSelectedPrice: (price: string | null) => void;
  updateBalance: (token: string, amount: number) => void;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  session: 'Regular',
  balances: {
    'USDT': 1000000.0,
    'BTC': 42.15682,
    'ETH': 312.45,
    'SOL': 2150.8,
    'TON': 1250000.0,
  },
  frozenBalances: {},
  language: 'en',
  currentSymbol: 'TSLAps/USDT',
  price: '488.91',
  selectedPrice: null,
  addOrder: (orderData, immediateFill = false) => {
    const symbol = get().currentSymbol;
    const baseSymbol = symbol.split('/')[0];
    const newOrder: Order = {
      ...orderData,
      symbol,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      status: immediateFill ? 'filled' : 'open',
    };

    set((state) => {
      const newBalances = { ...state.balances };
      const newFrozen = { ...state.frozenBalances };
      const totalCost = parseFloat(orderData.total);
      const amountToken = parseFloat(orderData.amount);

      if (immediateFill) {
        // Market order: Immediate balance update
        if (orderData.side === 'buy') {
          newBalances['USDT'] = (newBalances['USDT'] || 0) - totalCost;
          newBalances[baseSymbol] = (newBalances[baseSymbol] || 0) + amountToken;
        } else {
          newBalances['USDT'] = (newBalances['USDT'] || 0) + totalCost;
          newBalances[baseSymbol] = (newBalances[baseSymbol] || 0) - amountToken;
        }
      } else {
        // Limit order: Freeze funds/tokens
        if (orderData.side === 'buy') {
          newFrozen['USDT'] = (newFrozen['USDT'] || 0) + totalCost;
        } else {
          newFrozen[baseSymbol] = (newFrozen[baseSymbol] || 0) + amountToken;
        }
      }

      return { 
        orders: [newOrder, ...state.orders],
        balances: newBalances,
        frozenBalances: newFrozen
      };
    });
  },
  cancelOrder: (id) => {
    set((state) => {
      const order = state.orders.find(o => o.id === id);
      if (!order || order.status !== 'open') return state;

      const newFrozen = { ...state.frozenBalances };
      const baseSymbol = order.symbol.split('/')[0];
      const totalCost = parseFloat(order.total);
      const amountToken = parseFloat(order.amount);

      if (order.side === 'buy') {
        newFrozen['USDT'] = Math.max(0, (newFrozen['USDT'] || 0) - totalCost);
      } else {
        newFrozen[baseSymbol] = Math.max(0, (newFrozen[baseSymbol] || 0) - amountToken);
      }

      return {
        orders: state.orders.map((o) => 
          o.id === id ? { ...o, status: 'cancelled' as const } : o
        ),
        frozenBalances: newFrozen
      };
    });
  },
  matchOrders: (currentMarketPrice) => {
    const marketP = parseFloat(currentMarketPrice);
    if (isNaN(marketP)) return;

    set((state) => {
      let balancesChanged = false;
      const newBalances = { ...state.balances };
      const newFrozen = { ...state.frozenBalances };
      const newOrders = state.orders.map(order => {
        if (order.status !== 'open') return order;
        
        const limitP = parseFloat(order.price);
        const baseSymbol = order.symbol.split('/')[0];
        const totalCost = parseFloat(order.total);
        const amountToken = parseFloat(order.amount);

        let filled = false;
        if (order.side === 'buy' && marketP <= limitP) {
          filled = true;
          // Fill buy order: USDT from frozen -> base token to balance
          newFrozen['USDT'] = Math.max(0, (newFrozen['USDT'] || 0) - totalCost);
          newBalances['USDT'] = (newBalances['USDT'] || 0) - totalCost;
          newBalances[baseSymbol] = (newBalances[baseSymbol] || 0) + amountToken;
          balancesChanged = true;
        } else if (order.side === 'sell' && marketP >= limitP) {
          filled = true;
          // Fill sell order: Token from frozen -> USDT to balance
          newFrozen[baseSymbol] = Math.max(0, (newFrozen[baseSymbol] || 0) - amountToken);
          newBalances[baseSymbol] = (newBalances[baseSymbol] || 0) - amountToken;
          newBalances['USDT'] = (newBalances['USDT'] || 0) + totalCost;
          balancesChanged = true;
        }

        if (filled) {
          return { ...order, status: 'filled' as const };
        }
        return order;
      });

      if (balancesChanged) {
        return { orders: newOrders, balances: newBalances, frozenBalances: newFrozen };
      }
      return state;
    });
  },
  updateBalance: (token, amount) => {
    set((state) => ({
      balances: { ...state.balances, [token]: (state.balances[token] || 0) + amount }
    }));
  },
  setSession: (session) => set({ session }),
  setLanguage: (language) => set({ language }),
  setSymbol: (currentSymbol) => set({ currentSymbol }),
  setPrice: (price) => set({ price }),
  setSelectedPrice: (selectedPrice) => set({ selectedPrice }),
}));
