const PROXY_CONFIG = [
    {
      context: [
        '/dashboard', // Asegúrate de que el contexto coincida con tu URL de la API
      ],
      target: 'http://test-loritosworlddash.us-east-2.elasticbeanstalk.com',
      secure: false,
      changeOrigin: true,
      logLevel: 'debug'
    }
  ];
  
  module.exports = PROXY_CONFIG;
  