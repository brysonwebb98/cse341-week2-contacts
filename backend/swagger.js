const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Contacts API!',
        description: 'Contacts API documentation'
    },
    host: 'cse341-week2-contacts.onrender.com',
    schemes: ['https']
};

const outputFile = './swagger.json';
const routes = ['./server.js'];

swaggerAutogen(outputFile, routes, doc);