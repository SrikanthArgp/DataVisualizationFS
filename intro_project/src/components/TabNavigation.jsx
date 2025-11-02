import React from 'react'

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'line', name: 'Line Chart', icon: '📈' },
    { id: 'bar', name: 'Bar Chart', icon: '📊' },
    { id: 'pie', name: 'Pie Chart', icon: '🥧' },
    { id: 'table', name: 'Data Table', icon: '📋' }
  ]

  return (
    <div className="mb-8">
      <div className="flex justify-start">
        <nav className="flex space-x-0" aria-label="Tabs">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative flex items-center space-x-2 px-6 py-3 font-medium text-sm transition-all duration-300 ease-in-out outline-none
                ${activeTab === tab.id 
                  ? 'text-blue-600 bg-white transform scale-105 z-10 border-l-2 border-b-2 border-blue-600 border-t-0 border-r-0 rounded-bl-lg shadow-lg shadow-blue-600/15' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 hover:scale-102 border-0'
                }
              `}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}

export default TabNavigation