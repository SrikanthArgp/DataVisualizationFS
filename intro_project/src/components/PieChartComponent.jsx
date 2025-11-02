import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { useChartData } from '../utils/api'

const RADIAN = Math.PI / 180
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text 
      x={x} 
      y={y} 
      fill="white" 
      textAnchor={x > cx ? 'start' : 'end'} 
      dominantBaseline="central"
      fontSize={12}
      fontWeight="bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const PieChartComponent = () => {
  const { data, isLoading, error } = useChartData('pie');

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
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
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0)

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center text-green-800 mb-2">
          Product Category Distribution
        </h2>
        <p className="text-gray-600 text-center">
          Market Share by Product Categories
        </p>
      </div>
      
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value, name, props) => [
                `${value}% ($${props.payload.sales.toLocaleString()})`,
                name
              ]}
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color, fontWeight: 'bold' }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {data.map((item, index) => (
          <div 
            key={index}
            className="p-4 rounded-lg text-center border-l-4"
            style={{ borderLeftColor: item.color, backgroundColor: `${item.color}10` }}
          >
            <h3 className="text-sm font-semibold text-gray-800 mb-1">{item.name}</h3>
            <p className="text-lg font-bold" style={{ color: item.color }}>
              {item.value}%
            </p>
            <p className="text-xs text-gray-600">
              ${item.sales.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Market Value</h3>
          <p className="text-3xl font-bold text-gray-700">
            ${data.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PieChartComponent