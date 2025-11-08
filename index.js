// import dot env
require("dotenv").config(); // Load environment variables

// 1. Import express
const express = require("express");

// 2. Import cors
const cors = require("cors");

// 3. Import router
const routes = require("./router");

// 4. Import database connection
require("./connection");

// 5. Create server
const petadoptionserver = express();

// 6. Use cors to connect with frontend
petadoptionserver.use(cors());

// 7. Parse incoming JSON data
petadoptionserver.use(express.json())

// 8. Use the routes
petadoptionserver.use(routes);

// 9. Set port correctly (process.env.PORT should come first)
const PORT =  3000 || process.env.PORT

// 10. Start server
petadoptionserver.listen(PORT, () => {
  console.log(` Server running successfully at port: ${PORT}`);
});
