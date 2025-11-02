import React, { useState } from 'react'
import { QueryProvider } from './lib/queryClient.jsx'
import TabNavigation from './components/TabNavigation'
import LineChartComponent from './components/LineChartComponent'
import BarChartComponent from './components/BarChartComponent'
import PieChartComponent from './components/PieChartComponent'
import TableStyleSelector from './components/TableStyleSelector'
import ApiStatusComponent from './components/ApiStatusComponent'

function App() {
  const [activeTab, setActiveTab] = useState('line')

  const renderChart = () => {
    switch (activeTab) {
      case 'line':
        return <LineChartComponent />
      case 'bar':
        return <BarChartComponent />
      case 'pie':
        return <PieChartComponent />
      case 'table':
        return <TableStyleSelector />
      default:
        return <LineChartComponent />
    }
  }

  return (
    <QueryProvider>
      <div className="fixed inset-0 bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-6xl max-h-screen overflow-auto">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
              Business Analytics Dashboard
            </h1>
            <p className="text-gray-600 text-center">
              Interactive Data Visualization Platform with TanStack Query
            </p>
          </div>
          
          <ApiStatusComponent />
          
          <div className="transition-all duration-300 ease-in-out">
            {renderChart()}
          </div>
        </div>
      </div>
    </QueryProvider>
  )
}

export default App
