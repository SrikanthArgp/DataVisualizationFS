// Main routes file
async function routes(fastify, options) {
  
  // Health check for API
  fastify.get('/health', async (request, reply) => {
    return { 
      status: 'healthy', 
      service: 'data-visualization-api',
      timestamp: new Date().toISOString()
    };
  });

  // Bar Chart Data - Quarterly Department Performance
  fastify.get('/chart-data/bar', async (request, reply) => {
    return [
      { department: 'Sales', Q1: 8400, Q2: 8700, Q3: 8900, Q4: 9200 },
      { department: 'Marketing', Q1: 5400, Q2: 6100, Q3: 6800, Q4: 7200 },
      { department: 'Development', Q1: 7200, Q2: 7800, Q3: 8100, Q4: 8500 },
      { department: 'Support', Q1: 4200, Q2: 4600, Q3: 4900, Q4: 5100 },
      { department: 'HR', Q1: 3200, Q2: 3400, Q3: 3600, Q4: 3800 },
      { department: 'Finance', Q1: 4800, Q2: 5200, Q3: 5400, Q4: 5600 }
    ];
  });

  // Line Chart Data - Monthly Trends Analysis
  fastify.get('/chart-data/line', async (request, reply) => {
    return [
      { month: 'Jan', sales: 4000, revenue: 2400, customers: 240 },
      { month: 'Feb', sales: 3000, revenue: 1398, customers: 221 },
      { month: 'Mar', sales: 2000, revenue: 9800, customers: 229 },
      { month: 'Apr', sales: 2780, revenue: 3908, customers: 200 },
      { month: 'May', sales: 1890, revenue: 4800, customers: 218 },
      { month: 'Jun', sales: 2390, revenue: 3800, customers: 250 },
      { month: 'Jul', sales: 3490, revenue: 4300, customers: 210 },
      { month: 'Aug', sales: 4000, revenue: 2400, customers: 240 },
      { month: 'Sep', sales: 3200, revenue: 1900, customers: 280 },
      { month: 'Oct', sales: 4100, revenue: 2700, customers: 290 },
      { month: 'Nov', sales: 3800, revenue: 2200, customers: 310 },
      { month: 'Dec', sales: 4500, revenue: 3100, customers: 330 }
    ];
  });

  // Pie Chart Data - Product Category Distribution
  fastify.get('/chart-data/pie', async (request, reply) => {
    return [
      { name: 'Electronics', value: 35, sales: 42000, color: '#0088FE' },
      { name: 'Clothing', value: 25, sales: 30000, color: '#00C49F' },
      { name: 'Home & Garden', value: 20, sales: 24000, color: '#FFBB28' },
      { name: 'Books', value: 10, sales: 12000, color: '#FF8042' },
      { name: 'Sports', value: 8, sales: 9600, color: '#8884d8' },
      { name: 'Others', value: 2, sales: 2400, color: '#82ca9d' }
    ];
  });

  // Enhanced users endpoint with more comprehensive data
  fastify.get('/users', async (request, reply) => {
    return {
      users: [
        { 
          id: 1, 
          name: 'John Doe', 
          email: 'john@example.com',
          role: 'Admin',
          department: 'IT',
          status: 'Active',
          joinDate: '2023-01-15',
          salary: 75000,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 2, 
          name: 'Jane Smith', 
          email: 'jane@example.com',
          role: 'Manager',
          department: 'Sales',
          status: 'Active',
          joinDate: '2023-02-20',
          salary: 65000,
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 3, 
          name: 'Bob Johnson', 
          email: 'bob@example.com',
          role: 'Developer',
          department: 'IT',
          status: 'Active',
          joinDate: '2023-03-10',
          salary: 70000,
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 4, 
          name: 'Alice Brown', 
          email: 'alice@example.com',
          role: 'Designer',
          department: 'Marketing',
          status: 'Inactive',
          joinDate: '2023-04-05',
          salary: 60000,
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 5, 
          name: 'Charlie Wilson', 
          email: 'charlie@example.com',
          role: 'Analyst',
          department: 'Finance',
          status: 'Active',
          joinDate: '2023-05-12',
          salary: 55000,
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 6, 
          name: 'Diana Prince', 
          email: 'diana@example.com',
          role: 'HR Manager',
          department: 'HR',
          status: 'Active',
          joinDate: '2023-06-01',
          salary: 68000,
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 7, 
          name: 'Edward Green', 
          email: 'edward@example.com',
          role: 'Developer',
          department: 'IT',
          status: 'Active',
          joinDate: '2023-07-15',
          salary: 72000,
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop&crop=face'
        },
        { 
          id: 8, 
          name: 'Fiona Black', 
          email: 'fiona@example.com',
          role: 'Marketing Specialist',
          department: 'Marketing',
          status: 'Active',
          joinDate: '2023-08-20',
          salary: 50000,
          avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face'
        }
      ]
    };
  });

  // Paginated users endpoint with server-side filtering and sorting
  fastify.get('/users/paginated', async (request, reply) => {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      sortBy = 'id', 
      sortOrder = 'asc',
      department = '',
      status = ''
    } = request.query;
    
    // Simulate comprehensive user data
    const allUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', department: 'IT', status: 'Active', joinDate: '2023-01-15', salary: 75000, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', department: 'Sales', status: 'Active', joinDate: '2023-02-20', salary: 65000, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Developer', department: 'IT', status: 'Active', joinDate: '2023-03-10', salary: 70000, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
      { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Designer', department: 'Marketing', status: 'Inactive', joinDate: '2023-04-05', salary: 60000, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' },
      { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Analyst', department: 'Finance', status: 'Active', joinDate: '2023-05-12', salary: 55000, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face' },
      { id: 6, name: 'Diana Prince', email: 'diana@example.com', role: 'HR Manager', department: 'HR', status: 'Active', joinDate: '2023-06-01', salary: 68000, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face' },
      { id: 7, name: 'Edward Green', email: 'edward@example.com', role: 'Developer', department: 'IT', status: 'Active', joinDate: '2023-07-15', salary: 72000, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop&crop=face' },
      { id: 8, name: 'Fiona Black', email: 'fiona@example.com', role: 'Marketing Specialist', department: 'Marketing', status: 'Active', joinDate: '2023-08-20', salary: 50000, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face' },
      { id: 9, name: 'George White', email: 'george@example.com', role: 'Support Lead', department: 'Support', status: 'Active', joinDate: '2023-09-10', salary: 58000, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=32&h=32&fit=crop&crop=face' },
      { id: 10, name: 'Helen Gray', email: 'helen@example.com', role: 'QA Engineer', department: 'IT', status: 'Active', joinDate: '2023-10-05', salary: 62000, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face' },
      { id: 11, name: 'Ian Blue', email: 'ian@example.com', role: 'Product Manager', department: 'Product', status: 'Active', joinDate: '2023-11-01', salary: 80000, avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=32&h=32&fit=crop&crop=face' },
      { id: 12, name: 'Julia Red', email: 'julia@example.com', role: 'UX Designer', department: 'Design', status: 'Inactive', joinDate: '2023-12-15', salary: 67000, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=32&h=32&fit=crop&crop=face' }
    ];

    // Apply filters
    let filteredUsers = allUsers.filter(user => {
      const matchesSearch = search === '' || 
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.role.toLowerCase().includes(search.toLowerCase());
      
      const matchesDepartment = department === '' || user.department === department;
      const matchesStatus = status === '' || user.status === status;
      
      return matchesSearch && matchesDepartment && matchesStatus;
    });

    // Apply sorting
    filteredUsers.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      // Handle different data types
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    return {
      users: paginatedUsers,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredUsers.length / limit),
        totalItems: filteredUsers.length,
        itemsPerPage: parseInt(limit),
        hasNextPage: endIndex < filteredUsers.length,
        hasPrevPage: page > 1
      },
      filters: {
        departments: [...new Set(allUsers.map(u => u.department))],
        statuses: [...new Set(allUsers.map(u => u.status))]
      }
    };
  });

  // Create user endpoint
  fastify.post('/users', async (request, reply) => {
    const { body } = request;
    return { 
      message: 'User created successfully', 
      user: { id: Date.now(), ...body } 
    };
  });

  // Get user by ID
  fastify.get('/users/:id', async (request, reply) => {
    const { id } = request.params;
    return { 
      user: { 
        id: parseInt(id), 
        name: 'Sample User', 
        email: 'user@example.com' 
      } 
    };
  });
}

module.exports = routes;