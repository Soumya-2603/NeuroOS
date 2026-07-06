const Mocha = require('mocha');
const assert = require('chai').assert;
const request = require('request-promise');
const app = require('./server'); // assume this is the Express application we're testing and deploying

describe("App Tests", function () {
  it("Should respond with status code 200 for homepage route /", async function () {
    const response = await request.get(app);
    assert.equal(response.statusCode, 200);
  });
  
  // Add more tests as needed...
});

// Run the test suite using Mocha CLI: mocha example_test.js -u http://localhost:3000