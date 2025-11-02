// Common plugins configuration
async function plugins(fastify, options) {
  // This can be used for shared plugin configurations
  // For now, it's a placeholder for future plugins
  
  fastify.log.info('Common plugins loaded');
}

module.exports = plugins;