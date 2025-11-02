import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useChartData } from '../utils/api'

const BarChartComponent = () => {
  const { data, isLoading, error } = useChartData('bar');

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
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
        <h2 className="text-2xl font-bold text-center text-purple-800 mb-2">
          Quarterly Department Performance
        </h2>
        <p className="text-gray-600 text-center">
          Revenue by Department Across Four Quarters
        </p>
      </div>
      
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
              dataKey="department" 
              stroke="#666"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={60}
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
            <Bar 
              dataKey="Q1" 
              fill="#8b5cf6" 
              name="Q1 2024"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Q2" 
              fill="#a78bfa" 
              name="Q2 2024"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Q3" 
              fill="#c4b5fd" 
              name="Q3 2024"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Q4" 
              fill="#ddd6fe" 
              name="Q4 2024"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">Best Performing</h3>
          <p className="text-2xl font-bold text-purple-600">Sales Dept</p>
          <p className="text-sm text-purple-500">$35,200 total</p>
        </div>
        <div className="bg-indigo-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-indigo-800 mb-2">Total Revenue</h3>
          <p className="text-2xl font-bold text-indigo-600">
            ${data.reduce((sum, dept) => sum + dept.Q1 + dept.Q2 + dept.Q3 + dept.Q4, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-violet-50 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-violet-800 mb-2">Departments</h3>
          <p className="text-2xl font-bold text-violet-600">{data.length}</p>
          <p className="text-sm text-violet-500">Active teams</p>
        </div>
      </div>
    </div>
  )
}

export default BarChartComponent