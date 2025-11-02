// API utility functions for fetching data from backend
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const API_BASE_URL = 'http://localhost:3001/api';

// Base fetch function with error handling
const fetchFromAPI = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching from ${endpoint}:`, error);
    throw error;
  }
};

// Chart data fetchers
export const fetchChartData = async (chartType) => {
  return fetchFromAPI(`/chart-data/${chartType}`);
};

// User data fetchers
export const fetchUsers = async () => {
  const data = await fetchFromAPI('/users');
  return data.users;
};

export const fetchPaginatedUsers = async (params = {}) => {
  const { page = 1, limit = 10, search = '', sortBy = 'id', sortOrder = 'asc', department = '', status = '' } = params;
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    search,
    sortBy,
    sortOrder,
    department,
    status
  });
  
  return fetchFromAPI(`/users/paginated?${queryParams}`);
};

export const createUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const fetchHealthStatus = async () => {
  return fetchFromAPI('/health');
};

// TanStack Query Hooks
export const useChartData = (chartType, options = {}) => {
  return useQuery({
    queryKey: ['chartData', chartType],
    queryFn: () => fetchChartData(chartType),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options
  });
};

export const useUsers = (options = {}) => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 2, // 2 minutes
    ...options
  });
};

export const usePaginatedUsers = (params, options = {}) => {
  return useQuery({
    queryKey: ['users', 'paginated', params],
    queryFn: () => fetchPaginatedUsers(params),
    staleTime: 1000 * 30, // 30 seconds
    keepPreviousData: true, // Keep previous data while fetching new
    ...options
  });
};

export const useHealthStatus = (options = {}) => {
  return useQuery({
    queryKey: ['health'],
    queryFn: fetchHealthStatus,
    staleTime: 1000 * 60, // 1 minute
    ...options
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      // Invalidate and refetch users data
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};