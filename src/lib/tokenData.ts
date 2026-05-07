import { stockTokens, cryptoTokens } from './constants';

export const tokenData: Record<string, any> = {
  'TSLAps/USDT': {
    en: {
      name: "Tesla",
      description: "TSLAps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by Tesla (TSLA) common stock. Each TSLAps token represents one share of Tesla stock, and the tokens can be minted and redeemed through compliant channels.",
      core: { marketCap: '$15.24B', fdv: '$20.12B', volume24h: '$1.78B', volMCap: '0.1168', circulating: '31,165,643 TSLAps', total: '41,165,643 TSLAps', issueDate: '2023-10-12', underlying: 'Tesla (TSLA)', multiplier: '1 TSLAps = 1 TSLA', contract: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
      stock: {
        price: { open: '485.12', high: '492.45', low: '481.20', prevClose: '484.03', high52: '512.30', low52: '385.12' },
        financial: { volume: '12.4M', avgVol: '15.1M', marketCap: '$1.54T', pe: '45.12', eps: '10.84', roe: '24.15%', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Automotive & Energy', hq: 'Austin, Texas, USA', desc: "Tesla, Inc. designs, develops, manufactures, sells, and leases fully electric vehicles and energy generation and storage systems, and offers services related to its products." },
        corporateActions: [
          { type: 'Stock Split', date: '2022-08-25', ratio: '3-for-1', status: 'Completed' },
          { type: 'Stock Split', date: '2020-08-31', ratio: '5-for-1', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "特斯拉",
      description: "TSLAps 股票代币由 PS Strategic Solutions Limited 发行，底层 1:1 锚定特斯拉（TSLA）普通股，每 1 枚 TSLAps 对应 1 股特斯拉股票，代币可通过合规渠道进行铸造与赎回。",
      core: { marketCap: '市值 $15.24B', fdv: '完全稀释估值 $20.12B', volume24h: '24h 成交额 $1.78B', volMCap: '成交额/市值比 0.1168', circulating: '流通量 31,165,643 TSLAps', total: '总供应量 41,165,643 TSLAps', issueDate: '发行日期 2023-10-12', underlying: '底层资产 Tesla (TSLA)', multiplier: '乘数 1 TSLAps = 1 TSLA', contract: '合约地址 0x742d35Cc6634C0532925a3b844Bc454e4438f44e' },
      stock: {
        price: { open: '开盘价 485.12', high: '最高价 492.45', low: '最低价 481.20', prevClose: '昨收价 484.03', high52: '52周最高 512.30', low52: '52周最低 385.12' },
        financial: { volume: '成交量 12.4M', avgVol: '平均成交量(3M) 15.1M', marketCap: '市值 $1.54T', pe: '市盈率(TTM) 45.12', eps: '每股收益(TTM) 10.84', roe: '净资产收益率 24.15%', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 汽车与能源', hq: '总部 美国德克萨斯州奥斯汀', desc: "特斯拉公司设计、开发、制造、销售和租赁全电动汽车、能源生成和存储系统，并提供与其产品相关的服务。" },
        corporateActions: [
          { type: '拆股', date: '2022-08-25', ratio: '3:1', status: '已完成' },
          { type: '拆股', date: '2020-08-31', ratio: '5:1', status: '已完成' }
        ]
      }
    }
  },
  'AAPLps/USDT': {
    en: {
      name: "Apple",
      description: "AAPLps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by Apple Inc. (AAPL) common stock. Each AAPLps token represents one share of Apple stock, and the tokens can be minted and redeemed through compliant channels.",
      core: { marketCap: '$12.84B', fdv: '$18.45B', volume24h: '$1.12B', volMCap: '0.0872', circulating: '25,165,643 AAPLps', total: '35,165,643 AAPLps', issueDate: '2023-11-05', underlying: 'Apple (AAPL)', multiplier: '1 AAPLps = 1 AAPL', contract: '0x853d35Cc6634C0532925a3b844Bc454e4438f55f' },
      stock: {
        price: { open: '181.50', high: '184.20', low: '180.80', prevClose: '182.45', high52: '199.62', low52: '164.08' },
        financial: { volume: '52.4M', avgVol: '58.1M', marketCap: '$2.84T', pe: '28.12', eps: '6.42', roe: '154.15%', divYield: '0.52%', divFreq: 'Quarterly' },
        profile: { industry: 'Technology', hq: 'Cupertino, California, USA', desc: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide." },
        corporateActions: [
          { type: 'Dividend', date: '2024-02-09', ratio: '$0.24', status: 'Completed' },
          { type: 'Dividend', date: '2023-11-10', ratio: '$0.24', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "苹果",
      description: "AAPLps 股票代币由 PS Strategic Solutions Limited 发行，底层 1:1 锚定苹果公司（AAPL）普通股，每 1 枚 AAPLps 对应 1 股苹果股票。",
      core: { marketCap: '市值 $12.84B', fdv: '完全稀释估值 $18.45B', volume24h: '24h 成交额 $1.12B', volMCap: '成交额/市值比 0.0872', circulating: '流通量 25,165,643 AAPLps', total: '总供应量 35,165,643 AAPLps', issueDate: '发行日期 2023-11-05', underlying: '底层资产 Apple (AAPL)', multiplier: '乘数 1 AAPLps = 1 AAPL', contract: '合约地址 0x853d35Cc6634C0532925a3b844Bc454e4438f55f' },
      stock: {
        price: { open: '开盘价 181.50', high: '最高价 184.20', low: '最低价 180.80', prevClose: '昨收价 182.45', high52: '52周最高 199.62', low52: '52周最低 164.08' },
        financial: { volume: '成交量 52.4M', avgVol: '平均成交量(3M) 58.1M', marketCap: '市值 $2.84T', pe: '市盈率(TTM) 28.12', eps: '每股收益(TTM) 6.42', roe: '净资产收益率 154.15%', divYield: '股息率 0.52%', divFreq: '分红频率 季度' },
        profile: { industry: '行业 科技', hq: '总部 美国加利福尼亚州库比蒂诺', desc: "苹果公司在全球范围内设计、制造和销售智能手机、个人电脑、平板电脑、可穿戴设备和配件。" },
        corporateActions: [
          { type: '分红', date: '2024-02-09', ratio: '$0.24', status: '已完成' },
          { type: '分红', date: '2023-11-10', ratio: '$0.24', status: '已完成' }
        ]
      }
    }
  },
  'NVDAps/USDT': {
    en: {
      name: "NVIDIA",
      description: "NVDAps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by NVIDIA Corporation (NVDA) common stock. Each NVDAps token represents one share of NVIDIA stock, and the tokens can be minted and redeemed through compliant channels.",
      core: { marketCap: '$22.14B', fdv: '$30.12B', volume24h: '$2.78B', volMCap: '0.1254', circulating: '15,165,643 NVDAps', total: '25,165,643 NVDAps', issueDate: '2023-12-10', underlying: 'NVIDIA (NVDA)', multiplier: '1 NVDAps = 1 NVDA', contract: '0x964d35Cc6634C0532925a3b844Bc454e4438f66g' },
      stock: {
        price: { open: '720.12', high: '735.45', low: '718.20', prevClose: '726.13', high52: '746.11', low52: '262.25' },
        financial: { volume: '42.4M', avgVol: '45.1M', marketCap: '$1.84T', pe: '95.12', eps: '12.84', roe: '64.15%', divYield: '0.02%', divFreq: 'Quarterly' },
        profile: { industry: 'Semiconductors', hq: 'Santa Clara, California, USA', desc: "NVIDIA Corporation provides graphics, and compute and networking solutions worldwide." },
        corporateActions: [
          { type: 'Stock Split', date: '2021-07-20', ratio: '4-for-1', status: 'Completed' },
          { type: 'Dividend', date: '2024-03-27', ratio: '$0.04', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "英伟达",
      description: "NVDAps 股票代币由 PS Strategic Solutions Limited 发行，底层 1:1 锚定英伟达（NVDA）普通股，每 1 枚 NVDAps 对应 1 股英伟达股票，代币可通过合规渠道进行铸造与赎回。",
      core: { marketCap: '市值 $22.14B', fdv: '完全稀释估值 $30.12B', volume24h: '24h 成交额 $2.78B', volMCap: '成交额/市值比 0.1254', circulating: '流通量 15,165,643 NVDAps', total: '总供应量 25,165,643 NVDAps', issueDate: '发行日期 2023-12-10', underlying: '底层资产 NVIDIA (NVDA)', multiplier: '乘数 1 NVDAps = 1 NVDA', contract: '合约地址 0x964d35Cc6634C0532925a3b844Bc454e4438f66g' },
      stock: {
        price: { open: '开盘价 720.12', high: '最高价 735.45', low: '最低价 718.20', prevClose: '昨收价 726.13', high52: '52周最高 746.11', low52: '52周最低 262.25' },
        financial: { volume: '成交量 42.4M', avgVol: '平均成交量(3M) 45.1M', marketCap: '市值 $1.84T', pe: '市盈率(TTM) 95.12', eps: '每股收益(TTM) 12.84', roe: '净资产收益率 64.15%', divYield: '股息率 0.02%', divFreq: '分红频率 季度' },
        profile: { industry: '行业 半导体', hq: '总部 美国加利福尼亚州圣克拉拉', desc: "英伟达公司提供图形、计算和网络解决方案。" },
        corporateActions: [
          { type: '拆股', date: '2021-07-20', ratio: '4:1', status: '已完成' },
          { type: '分红', date: '2024-03-27', ratio: '$0.04', status: '已完成' }
        ]
      }
    }
  },
  'GOOGps/USDT': {
    en: {
      name: "Google (Alphabet)",
      description: "GOOGps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by Alphabet Inc. (GOOG) common stock. Each GOOGps token represents one share of Google stock.",
      core: { marketCap: '$1.84T', fdv: '$1.92T', volume24h: '$0.88B', volMCap: '0.0478', circulating: '10,165,643 GOOGps', total: '15,165,643 GOOGps', issueDate: '2023-09-15', underlying: 'Alphabet Inc. (GOOG)', multiplier: '1 GOOGps = 1 GOOG', contract: '0x111d35Cc6634C0532925a3b844Bc454e4438f11a' },
      stock: {
        price: { open: '142.12', high: '145.45', low: '141.20', prevClose: '143.96', high52: '154.11', low52: '102.25' },
        financial: { volume: '22.4M', avgVol: '25.1M', marketCap: '$1.82T', pe: '25.12', eps: '5.84', roe: '24.15%', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Internet Content & Information', hq: 'Mountain View, California, USA', desc: "Alphabet Inc. offers various platforms and services worldwide, including Google Search, YouTube, and Google Cloud." },
        corporateActions: [
          { type: 'Stock Split', date: '2022-07-18', ratio: '20-for-1', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "谷歌",
      description: "GOOGps 股票代币由 PS Strategic Solutions Limited 发行，底层 1:1 锚定 Alphabet Inc. (GOOG) 普通股。",
      core: { marketCap: '市值 $1.84T', fdv: '完全稀释估值 $1.92T', volume24h: '24h 成交额 $0.88B', volMCap: '成交额/市值比 0.0478', circulating: '流通量 10,165,643 GOOGps', total: '总供应量 15,165,643 GOOGps', issueDate: '发行日期 2023-09-15', underlying: '底层资产 Alphabet Inc. (GOOG)', multiplier: '乘数 1 GOOGps = 1 GOOG', contract: '合约地址 0x111d35Cc6634C0532925a3b844Bc454e4438f11a' },
      stock: {
        price: { open: '开盘价 142.12', high: '最高价 145.45', low: '最低价 141.20', prevClose: '昨收价 143.96', high52: '52周最高 154.11', low52: '52周最低 102.25' },
        financial: { volume: '成交量 22.4M', avgVol: '平均成交量(3M) 25.1M', marketCap: '市值 $1.82T', pe: '市盈率(TTM) 25.12', eps: '每股收益(TTM) 5.84', roe: '净资产收益率 24.15%', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 互联网内容与信息', hq: '总部 美国加利福尼亚州山景城', desc: "Alphabet Inc. 在全球提供各种平台和服务，包括 Google 搜索、YouTube 和 Google Cloud。" },
        corporateActions: [
          { type: '拆股', date: '2022-07-18', ratio: '20:1', status: '已完成' }
        ]
      }
    }
  },
  'AMZNps/USDT': {
    en: {
      name: "Amazon",
      description: "AMZNps stock tokens are backed 1:1 by Amazon.com, Inc. (AMZN) common stock.",
      core: { marketCap: '$1.74T', fdv: '$1.82T', volume24h: '$1.20B', volMCap: '0.0689', circulating: '15,165,643 AMZNps', total: '20,165,643 AMZNps', issueDate: '2023-08-10', underlying: 'Amazon.com, Inc. (AMZN)', multiplier: '1 AMZNps = 1 AMZN', contract: '0x222d35Cc6634C0532925a3b844Bc454e4438f22b' },
      stock: {
        price: { open: '172.12', high: '176.45', low: '170.20', prevClose: '174.42', high52: '185.11', low52: '96.25' },
        financial: { volume: '32.4M', avgVol: '35.1M', marketCap: '$1.72T', pe: '60.12', eps: '2.84', roe: '18.15%', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Internet Retail', hq: 'Seattle, Washington, USA', desc: "Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally." },
        corporateActions: [
          { type: 'Stock Split', date: '2022-06-06', ratio: '20-for-1', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "亚马逊",
      description: "AMZNps 股票代币底层 1:1 锚定亚马逊公司 (AMZN) 普通股。",
      core: { marketCap: '市值 $1.74T', fdv: '完全稀释估值 $1.82T', volume24h: '24h 成交额 $1.20B', volMCap: '成交额/市值比 0.0689', circulating: '流通量 15,165,643 AMZNps', total: '总供应量 20,165,643 AMZNps', issueDate: '发行日期 2023-08-10', underlying: '底层资产 Amazon.com, Inc. (AMZN)', multiplier: '乘数 1 AMZNps = 1 AMZN', contract: '合约地址 0x222d35Cc6634C0532925a3b844Bc454e4438f22b' },
      stock: {
        price: { open: '开盘价 172.12', high: '最高价 176.45', low: '最低价 170.20', prevClose: '昨收价 174.42', high52: '52周最高 185.11', low52: '96.25' },
        financial: { volume: '成交量 32.4M', avgVol: '平均成交量(3M) 35.1M', marketCap: '市值 $1.72T', pe: '市盈率(TTM) 60.12', eps: '每股收益(TTM) 2.84', roe: '净资产收益率 18.15%', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 互联网零售', hq: '总部 美国华盛顿州西雅图', desc: "亚马逊公司在北美及国际范围内从事消费品的零售销售及订阅业务。" },
        corporateActions: [
          { type: '拆股', date: '2022-06-06', ratio: '20:1', status: '已完成' }
        ]
      }
    }
  },
  'COINps/USDT': {
    en: {
      name: "Coinbase",
      description: "COINps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by Coinbase Global, Inc. (COIN) common stock.",
      core: { marketCap: '$5.24B', fdv: '$7.12B', volume24h: '$0.48B', volMCap: '0.0916', circulating: '12,165,643 COINps', total: '18,165,643 COINps', issueDate: '2024-01-15', underlying: 'Coinbase (COIN)', multiplier: '1 COINps = 1 COIN', contract: '0x123d35Cc6634C0532925a3b844Bc454e4438f77h' },
      stock: {
        price: { open: '220.12', high: '228.45', low: '218.20', prevClose: '224.50', high52: '283.48', low52: '46.43' },
        financial: { volume: '8.4M', avgVol: '10.1M', marketCap: '$54.2B', pe: 'N/A', eps: '-1.24', roe: '-5.15%', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Financial Services', hq: 'San Francisco, California, USA', desc: "Coinbase Global, Inc. provides financial infrastructure and technology for the cryptoeconomy." },
        corporateActions: [
          { type: 'Public Listing', date: '2021-04-14', ratio: 'N/A', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "Coinbase",
      description: "COINps 股票代币底层 1:1 锚定 Coinbase (COIN) 普通股。",
      core: { marketCap: '市值 $5.24B', fdv: '完全稀释估值 $7.12B', volume24h: '24h 成交额 $0.48B', volMCap: '成交额/市值比 0.0916', circulating: '流通量 12,165,643 COINps', total: '总供应量 18,165,643 COINps', issueDate: '发行日期 2024-01-15', underlying: '底层资产 Coinbase (COIN)', multiplier: '乘数 1 COINps = 1 COIN', contract: '合约地址 0x123d35Cc6634C0532925a3b844Bc454e4438f77h' },
      stock: {
        price: { open: '开盘价 220.12', high: '最高价 228.45', low: '最低价 218.20', prevClose: '昨收价 224.50', high52: '52周最高 283.48', low52: '52周最低 46.43' },
        financial: { volume: '成交量 8.4M', avgVol: '平均成交量(3M) 10.1M', marketCap: '市值 $54.2B', pe: '市盈率(TTM) N/A', eps: '每股收益(TTM) -1.24', roe: '净资产收益率 -5.15%', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 金融服务', hq: '总部 美国加利福尼亚州旧金山', desc: "Coinbase Global, Inc. 为加密经济提供 financial infrastructure and technology。" },
        corporateActions: [
          { type: '上市', date: '2021-04-14', ratio: 'N/A', status: '已完成' }
        ]
      }
    }
  },
  'MSTRps/USDT': {
    en: {
      name: "MicroStrategy",
      description: "MSTRps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by MicroStrategy Incorporated (MSTR) common stock.",
      core: { marketCap: '$8.24B', fdv: '$11.12B', volume24h: '$0.78B', volMCap: '0.0946', circulating: '5,165,643 MSTRps', total: '8,165,643 MSTRps', issueDate: '2024-02-10', underlying: 'MicroStrategy (MSTR)', multiplier: '1 MSTRps = 1 MSTR', contract: '0x234d35Cc6634C0532925a3b844Bc454e4438f88i' },
      stock: {
        price: { open: '1420.12', high: '1480.45', low: '1410.20', prevClose: '1450.20', high52: '1999.99', low52: '307.11' },
        financial: { volume: '1.4M', avgVol: '2.1M', marketCap: '$25.2B', pe: 'N/A', eps: '-5.84', roe: '-12.15%', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Software', hq: 'Tysons, Virginia, USA', desc: "MicroStrategy Incorporated provides enterprise analytics and mobility software and services." },
        corporateActions: [
          { type: 'Stock Split', date: '2024-03-20', ratio: '2-for-1', status: 'Pending' }
        ]
      }
    },
    zh: {
      name: "MicroStrategy",
      description: "MSTRps 股票代币底层 1:1 锚定 MicroStrategy (MSTR) 普通股。",
      core: { marketCap: '市值 $8.24B', fdv: '完全稀释估值 $11.12B', volume24h: '24h 成交额 $0.78B', volMCap: '成交额/市值比 0.0946', circulating: '流通量 5,165,643 MSTRps', total: '总供应量 8,165,643 MSTRps', issueDate: '发行日期 2024-02-10', underlying: '底层资产 MicroStrategy (MSTR)', multiplier: '乘数 1 MSTRps = 1 MSTR', contract: '合约地址 0x234d35Cc6634C0532925a3b844Bc454e4438f88i' },
      stock: {
        price: { open: '开盘价 1420.12', high: '最高价 1480.45', low: '最低价 1410.20', prevClose: '昨收价 1450.20', high52: '52周最高 1999.99', low52: '307.11' },
        financial: { volume: '成交量 1.4M', avgVol: '平均成交量(3M) 2.1M', marketCap: '市值 $25.2B', pe: '市盈率(TTM) N/A', eps: '每股收益(TTM) -5.84', roe: '净资产收益率 -12.15%', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 软件', hq: '总部 美国弗吉尼亚州泰森斯', desc: "MicroStrategy Incorporated 提供企业分析和移动软件及服务。" },
        corporateActions: [
          { type: '拆股', date: '2024-03-20', ratio: '2:1', status: '待处理' }
        ]
      }
    }
  },
  'CRCLps/USDT': {
    en: {
      name: "Circle",
      description: "CRCLps stock tokens are issued by PS Strategic Solutions Limited and are backed 1:1 by Circle Internet Financial common stock.",
      core: { marketCap: '$2.24B', fdv: '$3.12B', volume24h: '$0.18B', volMCap: '0.0803', circulating: '2,165,643 CRCLps', total: '3,165,643 CRCLps', issueDate: '2024-03-05', underlying: 'Circle', multiplier: '1 CRCLps = 1 Circle', contract: '0x345d35Cc6634C0532925a3b844Bc454e4438f99j' },
      stock: {
        price: { open: '1.00', high: '1.00', low: '1.00', prevClose: '1.00', high52: '1.00', low52: '1.00' },
        financial: { volume: '0.4M', avgVol: '0.5M', marketCap: '$10.2B', pe: 'N/A', eps: 'N/A', roe: 'N/A', divYield: '0.00%', divFreq: 'N/A' },
        profile: { industry: 'Financial Services', hq: 'Boston, Massachusetts, USA', desc: "Circle is a global financial technology firm that enables businesses of all sizes to harness the power of digital currencies and public blockchains for payments, commerce and financial applications." },
        corporateActions: [
          { type: 'Direct Issuance', date: '2024-01-20', ratio: 'N/A', status: 'Completed' }
        ]
      }
    },
    zh: {
      name: "Circle",
      description: "CRCLps 股票代币底层 1:1 锚定 Circle 普通股。",
      core: { marketCap: '市值 $2.24B', fdv: '完全稀释估值 $3.12B', volume24h: '24h 成交额 $0.18B', volMCap: '成交额/市值比 0.0803', circulating: '流通量 2,165,643 CRCLps', total: '总供应量 3,165,643 CRCLps', issueDate: '发行日期 2024-03-05', underlying: '底层资产 Circle', multiplier: '乘数 1 CRCLps = 1 Circle', contract: '合约地址 0x345d35Cc6634C0532925a3b844Bc454e4438f99j' },
      stock: {
        price: { open: '开盘价 1.00', high: '最高价 1.00', low: '最低价 1.00', prevClose: '昨收价 1.00', high52: '52周最高 1.00', low52: '52周最低 1.00' },
        financial: { volume: '成交量 0.4M', avgVol: '平均成交量(3M) 0.5M', marketCap: '市值 $10.2B', pe: '市盈率(TTM) N/A', eps: '每股收益(TTM) N/A', roe: '净资产收益率 N/A', divYield: '股息率 0.00%', divFreq: '分红频率 N/A' },
        profile: { industry: '行业 金融服务', hq: '总部 美国马萨诸塞州波士顿', desc: "Circle 是一家全球金融科技公司，使各种规模的企业能够利用数字货币和公共区块链的力量进行支付、商业和金融应用。" },
        corporateActions: [
          { type: '定向发行', date: '2024-01-20', ratio: 'N/A', status: '已完成' }
        ]
      }
    }
  }
};

export const getGenericTokenInfo = (symbol: string, language: string) => {
  const base = symbol.split('/')[0];
  const isRWA = base.endsWith('ps');
  const underlying = isRWA ? base.replace('ps', '') : base;
  
  const token = stockTokens.find(t => t.ticker === symbol) || cryptoTokens.find(t => t.ticker === symbol);
  const name = token ? token.name : underlying;

  return {
    name,
    description: language === 'en' 
      ? `${base} tokens are backed 1:1 by ${name} assets and issued through compliant channels.`
      : `${base} 代币由 ${name} 资产 1:1 锚定，并通过合规渠道发行。`,
    core: {
      marketCap: '$10.00B',
      fdv: '$12.00B',
      volume24h: '$0.50B',
      volMCap: '0.0500',
      circulating: `1,000,000 ${base}`,
      total: `1,000,000 ${base}`,
      issueDate: '2023-01-01',
      underlying: name,
      multiplier: `1 ${base} = 1 ${underlying}`,
      contract: '0x0000000000000000000000000000000000000000'
    },
    stock: {
      price: { open: '100.00', high: '105.00', low: '95.00', prevClose: '98.00', high52: '120.00', low52: '80.00' },
      financial: { volume: '1.0M', avgVol: '1.2M', marketCap: '$100.0B', pe: '20.00', eps: '5.00', roe: '15.00%', divYield: '1.00%', divFreq: 'Quarterly' },
      profile: { industry: isRWA ? 'Technology & Finance' : 'Blockchain', hq: 'Global', desc: `${name} is a leading entity in the ${isRWA ? 'traditional finance' : 'cryptocurrency'} sector.` },
      corporateActions: isRWA ? [
        { type: language === 'en' ? 'Dividend' : '分红', date: '2024-01-15', ratio: '$0.50', status: language === 'en' ? 'Completed' : '已完成' }
      ] : undefined
    }
  };
};
