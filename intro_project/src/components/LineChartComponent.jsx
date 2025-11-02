import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useChartData } from '../utils/api'

const LineChartComponent = () => {
  const { data, isLoading, error } = useChartData('line');

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <div className="text-lg text-gray-600">Loading chart data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="text-lg text-red-600 mb-2">Failed to load chart data</div>
          <div className="text-sm text-gray-500">{error.message}</div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-2">
          Monthly Trends Analysis
        </h2>
        <p className="text-gray-600 text-center">
          Sales, Revenue, and Customer Growth Over Time
        </p>
      </div>
      
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              stroke="#666"
              fontSize={12}
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="sales" 
              stroke="#2563eb" 
              strokeWidth={3}
              dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#2563eb', strokeWidth: 2 }}
              name="Sales"
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#dc2626" 
              strokeWidth={3}
              dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#dc2626', strokeWidth: 2 }}
              name="Revenue"
            />
            <Line 
              type="monotone" 
              dataKey="customers" 
              stroke="#16a34a" 
              strokeWidth={3}
              dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#16a34a', strokeWidth: 2 }}
              name="Customers"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Total Sales</h3>
          <p className="text-2xl font-bold text-blue-600">
            {data.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Total Revenue</h3>
          <p className="text-2xl font-bold text-red-600">
            ${data.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Total Customers</h3>
          <p className="text-2xl font-bold text-green-600">
            {data.reduce((sum, item) => sum + item.customers, 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default LineChartComponent