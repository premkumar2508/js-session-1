const http = require('http')

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`)

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.end('Home page')
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.end('About page')
  } else if (req.url === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }))
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('404 — Page not found')
  }
})

server.listen(3001, () => console.log('Server running at http://localhost:3001'))

/* 
- process.uptime() returns the number of seconds the Node.js process has been running since boot.
- 'Content-Type: application/json' acts as a strict instruction to the receiving browser/client 
  that the incoming data payload should be parsed as a Javascript Object, not raw text or HTML.
 */