"use client";
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet, 
  Calendar, 
  Download, 
  RefreshCw,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Define types for different data structures
type MonthlyData = {
  month: string;
  profit: number;
  loss: number;
  revenue: number;
  expenses: number;
};

type WeeklyData = {
  week: string;
  profit: number;
  loss: number;
  revenue: number;
};

type QuarterlyData = {
  quarter: string;
  profit: number;
  loss: number;
  revenue: number;
};

type ChartData = MonthlyData | WeeklyData | QuarterlyData;

type ExpenseCategory = {
  name: string;
  value: number;
  color: string;
};

const HomePage = () => {
  const [timeRange, setTimeRange] = useState<'weekly' | 'monthly' | 'quarterly'>('monthly');
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area'>('line');

  // Financial Data
  const monthlyData: MonthlyData[] = [
    { month: 'Jan', profit: 42500, loss: 5200, revenue: 47700, expenses: 4200 },
    { month: 'Feb', profit: 43800, loss: 4800, revenue: 48600, expenses: 4500 },
    { month: 'Mar', profit: 51200, loss: 6100, revenue: 57300, expenses: 5800 },
    { month: 'Apr', profit: 48900, loss: 5400, revenue: 54300, expenses: 5100 },
    { month: 'May', profit: 56300, loss: 7200, revenue: 63500, expenses: 6800 },
    { month: 'Jun', profit: 85400, loss: 12200, revenue: 97600, expenses: 11500 },
  ];

  const weeklyData: WeeklyData[] = [
    { week: 'Week 1', profit: 18500, loss: 2800, revenue: 21300 },
    { week: 'Week 2', profit: 21200, loss: 3100, revenue: 24300 },
    { week: 'Week 3', profit: 19800, loss: 2900, revenue: 22700 },
    { week: 'Week 4', profit: 25900, loss: 3400, revenue: 29300 },
  ];

  const quarterlyData: QuarterlyData[] = [
    { quarter: 'Q1', profit: 138400, loss: 16500, revenue: 154900 },
    { quarter: 'Q2', profit: 190600, loss: 26800, revenue: 217400 },
  ];

  const categoryExpenses: ExpenseCategory[] = [
    { name: 'Inventory', value: 45, color: '#3b82f6' },
    { name: 'Salary', value: 25, color: '#10b981' },
    { name: 'Rent', value: 15, color: '#f59e0b' },
    { name: 'Utilities', value: 8, color: '#ef4444' },
    { name: 'Marketing', value: 7, color: '#8b5cf6' },
  ];

  const getDataByTimeRange = (): ChartData[] => {
    switch(timeRange) {
      case 'weekly':
        return weeklyData;
      case 'monthly':
        return monthlyData;
      case 'quarterly':
        return quarterlyData;
      default:
        return monthlyData;
    }
  };

  const data = getDataByTimeRange();

  const getXAxisKey = (): string => {
    switch(timeRange) {
      case 'weekly':
        return 'week';
      case 'monthly':
        return 'month';
      case 'quarterly':
        return 'quarter';
      default:
        return 'month';
    }
  };

  const stats = [
    { 
      title: "Total Profit", 
      value: "₹85,400", 
      change: "+12%", 
      icon: TrendingUp, 
      color: "green",
      bgColor: "bg-green-50 dark:bg-green-900/10",
      borderColor: "border-green-200 dark:border-green-800/50",
      textColor: "text-green-700 dark:text-green-400"
    },
    { 
      title: "Total Expenses", 
      value: "₹12,200", 
      change: "+5%", 
      icon: TrendingDown, 
      color: "red",
      bgColor: "bg-red-50 dark:bg-red-900/10",
      borderColor: "border-red-200 dark:border-red-800/50",
      textColor: "text-red-700 dark:text-red-400"
    },
    { 
      title: "Net Revenue", 
      value: "₹73,200", 
      change: "+9%", 
      icon: DollarSign, 
      color: "blue",
      bgColor: "bg-blue-50 dark:bg-blue-900/10",
      borderColor: "border-blue-200 dark:border-blue-800/50",
      textColor: "text-blue-700 dark:text-blue-400"
    },
    { 
      title: "Available Balance", 
      value: "₹1,45,000", 
      change: "+18%", 
      icon: Wallet, 
      color: "zinc",
      bgColor: "bg-zinc-100 dark:bg-zinc-900",
      borderColor: "border-zinc-200 dark:border-zinc-800",
      textColor: "text-zinc-900 dark:text-white"
    },
  ];

  // Fix Tooltip error by using any or checking value type
  const tooltipFormatter = (value: any) => {
    if (value === undefined || value === null) return ['₹0', ''];
    return [`₹${value.toLocaleString()}`, ''];
  };

  // Custom label renderer for PieChart to avoid undefined percent
  const renderCustomLabel = (entry: any) => {
    const { name, percent } = entry;
    if (percent === undefined) return name;
    return `${name} ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-zinc-950 dark:to-zinc-900">
      <Navbar />

      <main className="max-w-7xl mx-auto p-6 sm:p-8">
        {/* Header Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Financial Overview
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 mt-2">
              Sri Sai Electronics - Real-time profit & loss analytics
            </p>
          </div>
          
          <div className="flex gap-3 mt-4 md:mt-0">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:shadow-md transition-all">
              <Download className="w-4 h-4" />
              <span className="text-sm">Export</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:shadow-md transition-all">
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm">Refresh</span>
            </button>
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-6 ${stat.bgColor} rounded-2xl border ${stat.borderColor} transition-all hover:shadow-lg hover:-translate-y-1`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 bg-${stat.color}-500 rounded-lg text-white`}>
                  <stat.icon size={20} />
                </div>
                <span className={`text-xs font-bold text-${stat.color}-600 uppercase tracking-wider ${stat.color === 'zinc' ? 'dark:text-zinc-400' : ''}`}>
                  {stat.change} vs last month
                </span>
              </div>
              <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</h3>
              <p className={`text-2xl font-bold mt-1 ${stat.textColor}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Chart - Revenue/Profit Trend */}
          <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Revenue & Profit Trend</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Monthly performance overview</p>
              </div>
              
              <div className="flex gap-2 mt-4 sm:mt-0">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as 'weekly' | 'monthly' | 'quarterly')}
                  className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm outline-none"
                >
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                </select>
                
                <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                  <button
                    onClick={() => setChartType('line')}
                    className={`p-1.5 rounded transition-all ${chartType === 'line' ? 'bg-white dark:bg-zinc-700 shadow' : ''}`}
                  >
                    <LineChartIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setChartType('bar')}
                    className={`p-1.5 rounded transition-all ${chartType === 'bar' ? 'bg-white dark:bg-zinc-700 shadow' : ''}`}
                  >
                    <BarChart3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setChartType('area')}
                    className={`p-1.5 rounded transition-all ${chartType === 'area' ? 'bg-white dark:bg-zinc-700 shadow' : ''}`}
                  >
                    <PieChartIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'line' && (
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey={getXAxisKey()} />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={tooltipFormatter}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} name="Profit" />
                    <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} name="Loss" />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue" />
                  </LineChart>
                )}
                {chartType === 'bar' && (
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey={getXAxisKey()} />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={tooltipFormatter}
                    />
                    <Legend />
                    <Bar dataKey="profit" fill="#10b981" name="Profit" />
                    <Bar dataKey="loss" fill="#ef4444" name="Loss" />
                    <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
                  </BarChart>
                )}
                {chartType === 'area' && (
                  <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey={getXAxisKey()} />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={tooltipFormatter}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="profit" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Profit" />
                    <Area type="monotone" dataKey="loss" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} name="Loss" />
                    <Area type="monotone" dataKey="revenue" stackId="3" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Revenue" />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expense Distribution Pie Chart */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-lg">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Expense Distribution</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">By category</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryExpenses}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomLabel}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {categoryExpenses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => [`${value}%`, 'Percentage']}
                    contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryExpenses.map((cat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">{cat.name}</span>
                  <span className="text-xs font-bold ml-auto">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Performance Table */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-lg">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Monthly Performance</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">Month</th>
                    <th className="text-right py-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">Profit</th>
                    <th className="text-right py-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">Loss</th>
                    <th className="text-right py-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">Revenue</th>
                   </tr>
                </thead>
                <tbody>
                  {monthlyData.map((item, idx) => (
                    <tr key={idx} className="border-b border-zinc-100 dark:border-zinc-800">
                      <td className="py-3 text-sm font-medium">{item.month}</td>
                      <td className="py-3 text-sm text-right text-green-600 dark:text-green-400">₹{item.profit.toLocaleString()}</td>
                      <td className="py-3 text-sm text-right text-red-600 dark:text-red-400">₹{item.loss.toLocaleString()}</td>
                      <td className="py-3 text-sm text-right text-blue-600 dark:text-blue-400">₹{item.revenue.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-lg">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Key Insights</h2>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold text-green-700 dark:text-green-400">Highest Profit Month</h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">June 2024 with ₹85,400 profit, showing 35% growth from previous month</p>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-blue-700 dark:text-blue-400">Revenue Milestone</h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Crossed ₹5,00,000 in total revenue for Q2 2024, exceeding targets by 15%</p>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                  <h3 className="font-semibold text-yellow-700 dark:text-yellow-400">Expense Analysis</h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Inventory costs account for 45% of total expenses. Consider bulk purchasing discounts.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;