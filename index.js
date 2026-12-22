const http = require("node:http");

http.createServer((req, res) => {
  const ok = req.method === "GET" && req.url === "/health";
  res.writeHead(ok ? 200 : 404, { "Content-Type": "text/plain" });
  res.end(ok ? "pilot-node\n" : "");
}).listen(Number(process.env.PORT || 3000), "0.0.0.0");
