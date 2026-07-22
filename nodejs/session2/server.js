const http = require('http')
const fs = require('fs')
const path = require('path')
const os = require('os')

const DATA_PATH = path.join(__dirname, 'data.json')

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`)

  // Helper function to send standard JSON responses
  const sendJSON = (statusCode, payload) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(payload))
  }

  try {
    // We parse the data synchronously here for simplicity, but in production, 
    // a database connection or async fs.promises would be utilized.
    const users = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'))

    // URL Parsing Array
    const urlParts = req.url.split('/').filter(Boolean) 

    if (req.method === 'GET') {
      
      // Route: /health
      if (req.url === '/health') {
        return sendJSON(200, {
          status: 'ok',
          platform: os.platform(),
          memory: {
            totalMB: Math.round(os.totalmem() / 1024 / 1024),
            freeMB: Math.round(os.freemem() / 1024 / 1024)
          },
          uptime: Number(process.uptime().toFixed(1))
        })
      }

      // Route: /users
      if (req.url === '/users') {
        return sendJSON(200, users)
      }

      // Route: /users/top
      if (req.url === '/users/top') {
        const topUsers = users.filter(u => u.score >= 90)
        return sendJSON(200, topUsers)
      }

      // Route: /users/:id (Dynamic Parameter)
      if (urlParts[0] === 'users' && urlParts.length === 2) {
        const targetId = parseInt(urlParts[1])
        const user = users.find(u => u.id === targetId)
        
        if (user) {
          return sendJSON(200, user)
        } else {
          return sendJSON(404, { error: "User not found" })
        }
      }
    }

    // Catch-All 404 Route
    sendJSON(404, { error: "Route not found" })

  } catch (error) {
    console.error(error)
    sendJSON(500, { error: "Internal Server Error" })
  }
})

server.listen(3000, () => {
  console.log('API Gateway active on port 3000')
})

/* Health Check Endpoints
In enterprise infrastructure, backend servers are often deployed inside clusters managed by 
Kubernetes or AWS Load Balancers. These managers constantly ping the `/health` endpoint every 
few seconds. If the endpoint returns an error or takes too long (meaning memory is flooded), 
the load balancer will automatically kill the server and spin up a fresh instance.
*/