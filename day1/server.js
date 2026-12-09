let http = require("http");
let server = http.createServer((req, res) => {
  console.log("Helooooooooooo Serverrrrrrrrr");
  res.end("Maine tumhari baat sunliiii");
});

server.listen(3000, () => {
  console.log("Server is running on the port 3000");
});
