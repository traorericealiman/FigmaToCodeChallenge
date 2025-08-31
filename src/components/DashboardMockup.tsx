import React from 'react';
import { Search, Bell, User, TrendingUp, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const DashboardMockup = () => {
  const chartData = [
    { month: 'Jan', value: 45, delay: 0 },
    { month: 'Feb', value: 65, delay: 100 },
    { month: 'Mar', value: 80, delay: 200 },
    { month: 'Apr', value: 75, delay: 300 },
    { month: 'May', value: 85, delay: 400 },
    { month: 'Jun', value: 70, delay: 500 },
    { month: 'Jul', value: 90, delay: 600 },
    { month: 'Aug', value: 85, delay: 700 },
    { month: 'Sep', value: 95, delay: 800 },
    { month: 'Oct', value: 80, delay: 900 },
    { month: 'Nov', value: 75, delay: 1000 },
    { month: 'Dec', value: 85, delay: 1100 }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-all duration-500 hover:shadow-3xl hover:scale-105 group">
      {/* Dashboard Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 group-hover:bg-gray-100 transition-colors duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-gray-800">Spend.In</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 transition-colors duration-300" />
              <input 
                type="text" 
                placeholder="Search something here"
                className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm w-64 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 hover:shadow-md"
              />
            </div>
            <div className="relative hover:scale-110 transition-transform duration-300 cursor-pointer">
              <Bell className="w-5 h-5 text-gray-600 hover:text-purple-600 transition-colors duration-300" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
            <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700 hover:text-purple-600 transition-colors duration-300">John Connor</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 p-4 group-hover:bg-gray-50 transition-colors duration-300">
          <nav className="space-y-2">
            <div className="bg-purple-100 text-purple-700 px-4 py-3 rounded-lg font-medium hover:bg-purple-200 transition-all duration-300 hover:scale-105 hover:shadow-md">
              Dashboard
            </div>
            <div className="text-gray-600 px-4 py-3 hover:bg-purple-50 hover:text-purple-600 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:translate-x-2">
              Insight
            </div>
            <div className="text-gray-600 px-4 py-3 hover:bg-purple-50 hover:text-purple-600 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:translate-x-2">
              Invoices
            </div>
            <div className="text-gray-600 px-4 py-3 hover:bg-purple-50 hover:text-purple-600 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:translate-x-2">
              Products
            </div>
            <div className="text-gray-600 px-4 py-3 hover:bg-purple-50 hover:text-purple-600 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:translate-x-2">
              Reimburse
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 animate-in fade-in duration-1000 delay-500">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2 hover:text-purple-600 transition-colors duration-300">Spending Statistics</h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <button className="hover:text-purple-600 transition-all duration-300 hover:scale-110">‹ 2024 ›</button>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Your balance</p>
              <p className="text-3xl font-bold text-gray-800 hover:text-purple-600 transition-colors duration-300 cursor-default">
                $<AnimatedCounter end={120435} duration={2500} suffix=".00" />
              </p>
              <p className="text-sm text-gray-500">USD</p>
              <div className="flex space-x-2 mt-4">
                <button className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-600 transition-all duration-300 flex items-center space-x-1 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25 active:scale-95 group btn-pulse">
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                  <span>Top Up</span>
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 hover:border-purple-300 hover:text-purple-600 transition-all duration-300 flex items-center space-x-1 hover:scale-110 hover:shadow-lg active:scale-95 group">
                  <ArrowDownLeft className="w-4 h-4 group-hover:-rotate-45 transition-transform duration-300" />
                  <span>Transfer</span>
                </button>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300">
            <div className="flex items-end justify-between h-64 space-x-2">
              {chartData.map((item, index) => (
                <div key={item.month} className="flex flex-col items-center space-y-2 group">
                  <div 
                    className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-md w-8 transition-all duration-500 hover:from-purple-600 hover:to-purple-500 hover:scale-110 cursor-pointer animate-in slide-in-from-bottom"
                    style={{ height: `${item.value}%` }}
                    style={{ 
                      height: `${item.value}%`,
                      animationDelay: `${1500 + item.delay}ms`
                    }}
                  ></div>
                  <span className="text-xs text-gray-600 group-hover:text-purple-600 transition-colors duration-300">{item.month}</span>
                </div>
              ))}
            </div>
            
            {/* Chart tooltip mockup */}
            <div className="relative">
              <div className="absolute top-4 left-1/3 bg-gray-800 text-white px-3 py-2 rounded-lg text-xs animate-in fade-in duration-500 delay-2000 hover:scale-110 transition-transform duration-300 cursor-pointer">
                <div className="text-gray-300">Nov</div>
                <div className="font-semibold">$15,000</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMockup;