import React, { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import { usePaginatedUsers } from '../utils/api';

const TanStackTableComponent = () => {
  const [globalFilter, setGlobalFilter] = useState('');
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);

  // Convert TanStack table state to API params
  const apiParams = useMemo(() => {
    const sortBy = sorting[0]?.id || 'id';
    const sortOrder = sorting[0]?.desc ? 'desc' : 'asc';
    
    return {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
      search: globalFilter,
      sortBy,
      sortOrder,
      department: columnFilters.find(f => f.id === 'department')?.value || '',
      status: columnFilters.find(f => f.id === 'status')?.value || '',
    };
  }, [pagination, globalFilter, sorting, columnFilters]);

  // Fetch data using TanStack Query
  const { data, isLoading, error, isFetching } = usePaginatedUsers(apiParams);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'avatar',
        header: '',
        size: 60,
        cell: ({ getValue }) => (
          <div className="flex justify-center">
            <img
              src={getValue()}
              alt="Avatar"
              className="w-8 h-8 rounded-full object-cover"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent('User')}&background=random`;
              }}
            />
          </div>
        ),
        enableSorting: false,
        enableGlobalFilter: false,
      },
      {
        accessorKey: 'id',
        header: 'ID',
        size: 60,
        cell: ({ getValue }) => (
          <span className="font-mono text-sm text-gray-600">#{getValue()}</span>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ getValue }) => (
          <div className="font-medium text-gray-900">{getValue()}</div>
        ),
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ getValue }) => (
          <div className="text-gray-600 text-sm">{getValue()}</div>
        ),
      },
      {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ getValue }) => (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {getValue()}
          </span>
        ),
      },
      {
        accessorKey: 'department',
        header: 'Department',
        cell: ({ getValue }) => (
          <span className="text-sm text-gray-700">{getValue()}</span>
        ),
        filterFn: 'equals',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => {
          const status = getValue();
          const statusColors = {
            'Active': 'bg-green-100 text-green-800',
            'Inactive': 'bg-red-100 text-red-800',
            'Pending': 'bg-yellow-100 text-yellow-800'
          };
          return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
              {status}
            </span>
          );
        },
        filterFn: 'equals',
      },
      {
        accessorKey: 'salary',
        header: 'Salary',
        cell: ({ getValue }) => (
          <span className="font-medium text-gray-900">
            ${getValue()?.toLocaleString()}
          </span>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleEdit(row.original)}
              className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(row.original)}
              className="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded transition-colors"
            >
              Delete
            </button>
          </div>
        ),
        enableSorting: false,
        enableGlobalFilter: false,
      },
    ],
    []
  );

  const table = useReactTable({
    data: data?.users || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      globalFilter,
      pagination,
      sorting,
      columnFilters,
    },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: data?.pagination?.totalPages || 0,
  });

  const handleEdit = (user) => {
    console.log('Edit user:', user);
    // Implement edit functionality
  };

  const handleDelete = (user) => {
    console.log('Delete user:', user);
    // Implement delete functionality
  };

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600">
          <div className="text-lg font-semibold">Error loading data</div>
          <div className="text-sm">{error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          TanStack Table with Query
        </h2>
        <p className="text-gray-600 text-center">
          Server-side pagination, sorting, and filtering with TanStack Query
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search users..."
          />
          
          <select
            value={columnFilters.find(f => f.id === 'department')?.value || ''}
            onChange={(e) => {
              if (e.target.value) {
                setColumnFilters(prev => [
                  ...prev.filter(f => f.id !== 'department'),
                  { id: 'department', value: e.target.value }
                ]);
              } else {
                setColumnFilters(prev => prev.filter(f => f.id !== 'department'));
              }
            }}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Departments</option>
            {data?.filters?.departments?.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={columnFilters.find(f => f.id === 'status')?.value || ''}
            onChange={(e) => {
              if (e.target.value) {
                setColumnFilters(prev => [
                  ...prev.filter(f => f.id !== 'status'),
                  { id: 'status', value: e.target.value }
                ]);
              } else {
                setColumnFilters(prev => prev.filter(f => f.id !== 'status'));
              }
            }}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Statuses</option>
            {data?.filters?.statuses?.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading indicator */}
      {(isLoading || isFetching) && (
        <div className="mb-4">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">
              {isLoading ? 'Loading...' : 'Updating...'}
            </span>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={
                          header.column.getCanSort()
                            ? 'cursor-pointer select-none flex items-center space-x-1 hover:bg-gray-100 p-1 rounded'
                            : ''
                        }
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {{
                          asc: ' ↑',
                          desc: ' ↓',
                        }[header.column.getIsSorted()] ?? (header.column.getCanSort() ? ' ↕️' : null)}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.map((row, index) => (
              <tr 
                key={row.id} 
                className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-4 whitespace-nowrap text-sm">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6">
        <div className="flex justify-between items-center w-full">
          <div className="text-sm text-gray-700">
            <span>Page {data?.pagination?.currentPage || 1} of {data?.pagination?.totalPages || 1}</span>
            <span className="ml-2">
              ({data?.pagination?.totalItems || 0} total results)
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.target.value));
              }}
              className="px-2 py-1 text-sm border border-gray-300 rounded"
            >
              {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Show {pageSize}
                </option>
              ))}
            </select>
            
            <div className="flex space-x-1">
              <button
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                {'<<'}
              </button>
              <button
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                {'<'}
              </button>
              <button
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                {'>'}
              </button>
              <button
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                {'>>'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TanStackTableComponent;