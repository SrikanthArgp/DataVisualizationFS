import React, { useState } from 'react';
import SimpleTableWithQuery from './SimpleTableWithQuery';
import ComprehensiveTableComponent from './ComprehensiveTableComponent';
import TanStackTableComponent from './TanStackTableComponent';

const TableStyleSelector = () => {
  const [selectedStyle, setSelectedStyle] = useState('tanstack');

  const tableStyles = [
    {
      id: 'tanstack',
      name: 'TanStack Table',
      description: 'Advanced table with TanStack Table & Query integration, server-side operations',
      icon: '🚀',
      features: ['Server-side pagination', 'Real-time updates', 'Advanced filtering', 'TanStack Query & Table']
    },
    {
      id: 'simple',
      name: 'Simple Query Table',
      description: 'Basic table with TanStack Query integration and client-side operations',
      icon: '⚡',
      features: ['TanStack Query', 'Client-side sorting', 'Search filtering', 'Lightweight']
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive Custom',
      description: 'Full-featured custom table with client-side operations',
      icon: '🔧',
      features: ['Client-side operations', 'Bulk actions', 'Row selection', 'No dependencies']
    }
  ];

  console.log('TableStyleSelector: Available styles:', tableStyles.length, tableStyles.map(s => s.name));
  console.log('TableStyleSelector: Selected style:', selectedStyle);

  const renderSelectedTable = () => {
    console.log('Rendering table for style:', selectedStyle);
    switch (selectedStyle) {
      case 'tanstack':
        return <TanStackTableComponent />;
      case 'simple':
        return <SimpleTableWithQuery />;
      case 'comprehensive':
        return <ComprehensiveTableComponent />;
      default:
        return <TanStackTableComponent />;
    }
  };

  return (
    <div className="w-full">
      {/* Style Selector */}
      <div className="mb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Data Table Visualization
          </h2>
          <p className="text-gray-600 text-center">
            Choose your preferred table implementation style ({tableStyles.length} options available)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 mb-6">
          {tableStyles.map((style) => (
            <div
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                selectedStyle === style.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{style.icon}</div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${selectedStyle === style.id ? 'text-blue-900' : 'text-gray-900'}`}>
                    {style.name}
                  </h3>
                  <p className={`text-sm mb-3 ${selectedStyle === style.id ? 'text-blue-700' : 'text-gray-600'}`}>
                    {style.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {style.features.map((feature, index) => (
                      <span
                        key={index}
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          selectedStyle === style.id
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedStyle === style.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300 bg-white'
                }`}>
                  {selectedStyle === style.id && (
                    <div className="w-full h-full rounded-full bg-white scale-50"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Selection Info */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">
              {tableStyles.find(s => s.id === selectedStyle)?.icon}
            </div>
            <div>
              <h4 className="font-semibold text-blue-900">
                Currently showing: {tableStyles.find(s => s.id === selectedStyle)?.name}
              </h4>
              <p className="text-sm text-blue-700">
                {tableStyles.find(s => s.id === selectedStyle)?.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Render Selected Table */}
      <div className="transition-all duration-300 ease-in-out">
        {renderSelectedTable()}
      </div>
    </div>
  );
};

export default TableStyleSelector;