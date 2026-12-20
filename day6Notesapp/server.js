const dotenv = require("dotenv");
dotenv.config();
const app = require("./src/app");

app.listen(3000, () => {
  console.log("Server is running in the port 3000");
});
