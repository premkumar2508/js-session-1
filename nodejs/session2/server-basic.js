const http = require('http')

/*
req and res
- req (Request): A readable stream containing everything the client sent (Headers, URL, Body, IP Address).
- res (Response): A writable stream used to send data back to the client (Status codes, JSON, HTML).
*/
const server = http.createServer((req, res) => {
  // req.method contains the HTTP verb (GET, POST, PUT, DELETE).
  // req.url contains the path requested after the domain (e.g., /about).
  console.log(`${req.method} ${req.url}`)

  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Hello from Node.js!')
})

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000')
})