import { TradeRoute } from '@/types';

export const routes: TradeRoute[] = [
  { id: 'cn-can', country: 'China', city: 'Guangzhou', port: 'Port of Nansha', airport: 'CAN', region: 'Asia', mode: 'both', airDays: 5, seaDays: 28 },
  { id: 'cn-sha', country: 'China', city: 'Shanghai', port: 'Shanghai Port', airport: 'PVG', region: 'Asia', mode: 'both', airDays: 6, seaDays: 30 },
  { id: 'cn-szx', country: 'China', city: 'Shenzhen', port: 'Yantian Port', airport: 'SZX', region: 'Asia', mode: 'both', airDays: 5, seaDays: 29 },
  { id: 'cn-ning', country: 'China', city: 'Ningbo', port: 'Ningbo-Zhoushan', region: 'Asia', mode: 'sea', seaDays: 31 },
  { id: 'ae-dxb', country: 'United Arab Emirates', city: 'Dubai', port: 'Jebel Ali', airport: 'DXB', region: 'Middle East', mode: 'both', airDays: 1, seaDays: 14 },
  { id: 'ae-shj', country: 'United Arab Emirates', city: 'Sharjah', airport: 'SHJ', region: 'Middle East', mode: 'air', airDays: 2 },
  { id: 'in-mum', country: 'India', city: 'Mumbai', port: 'Nhava Sheva', airport: 'BOM', region: 'Asia', mode: 'both', airDays: 3, seaDays: 12 },
  { id: 'in-del', country: 'India', city: 'New Delhi', airport: 'DEL', region: 'Asia', mode: 'air', airDays: 3 },
  { id: 'tr-ist', country: 'Turkey', city: 'Istanbul', port: 'Ambarli', airport: 'IST', region: 'Europe', mode: 'both', airDays: 4, seaDays: 22 },
  { id: 'nl-ams', country: 'Netherlands', city: 'Rotterdam', port: 'Port of Rotterdam', airport: 'AMS', region: 'Europe', mode: 'both', airDays: 4, seaDays: 30 },
  { id: 'de-ham', country: 'Germany', city: 'Hamburg', port: 'Port of Hamburg', airport: 'HAM', region: 'Europe', mode: 'both', airDays: 4, seaDays: 32 },
  { id: 'gb-lon', country: 'United Kingdom', city: 'London', port: 'Felixstowe', airport: 'LHR', region: 'Europe', mode: 'both', airDays: 4, seaDays: 33 },
  { id: 'it-mil', country: 'Italy', city: 'Milan/Genoa', port: 'Genoa', airport: 'MXP', region: 'Europe', mode: 'both', airDays: 4, seaDays: 28 },
  { id: 'us-nyc', country: 'United States', city: 'New York', port: 'Port Newark', airport: 'JFK', region: 'Americas', mode: 'both', airDays: 6, seaDays: 38 },
  { id: 'us-lax', country: 'United States', city: 'Los Angeles', port: 'Port of LA', airport: 'LAX', region: 'Americas', mode: 'both', airDays: 7, seaDays: 42 },
  { id: 'us-hou', country: 'United States', city: 'Houston', port: 'Port of Houston', region: 'Americas', mode: 'sea', seaDays: 40 },
  { id: 'za-drb', country: 'South Africa', city: 'Durban', port: 'Durban Harbour', airport: 'DUR', region: 'Africa', mode: 'both', airDays: 3, seaDays: 9 },
  { id: 'ke-mba', country: 'Kenya', city: 'Mombasa', port: 'Mombasa Port', airport: 'MBA', region: 'Africa', mode: 'both', airDays: 1, seaDays: 4 },
  { id: 'om-soo', country: 'Oman', city: 'Salalah', port: 'Salalah Port', region: 'Middle East', mode: 'sea', seaDays: 15 },
  { id: 'sg-sin', country: 'Singapore', city: 'Singapore', port: 'PSA Terminal', airport: 'SIN', region: 'Asia', mode: 'both', airDays: 5, seaDays: 18 },
  { id: 'my-pen', country: 'Malaysia', city: 'Penang', port: 'Penang Port', airport: 'PEN', region: 'Asia', mode: 'both', airDays: 5, seaDays: 20 },
  { id: 'th-bkk', country: 'Thailand', city: 'Bangkok', port: 'Laem Chabang', airport: 'BKK', region: 'Asia', mode: 'both', airDays: 5, seaDays: 24 },
  { id: 'jp-tyo', country: 'Japan', city: 'Tokyo', port: 'Yokohama', airport: 'NRT', region: 'Asia', mode: 'both', airDays: 6, seaDays: 34 },
  { id: 'be-ant', country: 'Belgium', city: 'Antwerp', port: 'Port of Antwerp', region: 'Europe', mode: 'sea', seaDays: 31 },
  { id: 'es-BCN', country: 'Spain', city: 'Barcelona', port: 'Port of Barcelona', airport: 'BCN', region: 'Europe', mode: 'both', airDays: 5, seaDays: 29 },
  { id: 'cd-fbm', country: 'DR Congo', city: 'Lubumbashi (transit)', port: 'via Dar es Salaam', region: 'Africa', mode: 'both', airDays: 2, seaDays: 10 },
];

export const transitRegions = ['All', 'Asia', 'Middle East', 'Europe', 'Americas', 'Africa'];
