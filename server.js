import http from "http";
const server = http.createServer((req, res) => {
  res.writeHead(200, {"Content-Type":"text/plain"});
  res.end("OK - otowebai node up on 3000\n");
});
server.listen(3000, "127.0.0.1", () => {
  console.log("otowebai listening on http://127.0.0.1:3000");
});
