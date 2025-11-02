const fastify = require('fastify')({ 
  logger: true 
});

// Register plugins
fastify.register(require('@fastify/cors'), {
  origin: ['http://localhost:5173', 'http://localhost:3000'], // Allow Vite dev server and other local apps
  credentials: true
});

fastify.register(require('@fastify/helmet'));

fastify.register(require('@fastify/rate-limit'), {
  max: 100,
  timeWindow: '1 minute'
});

// Register routes
fastify.register(require('./src/routes'), { prefix: '/api' });

// Health check route
fastify.get('/', async (request, reply) => {
  return { 
    message: 'Fastify Data Visualization API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  };
});

// Start server
const start = async () => {
  try {
    const PORT = process.env.PORT || 3001;
    const HOST = '0.0.0.0';
    
    await fastify.listen({ port: PORT, host: HOST });
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  await fastify.close();
  process.exit(0);
});

start();