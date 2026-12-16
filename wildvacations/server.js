import http from 'node:http'
const PORT=1024
const server=http.createServer((req, res)=>{
    res.end('Hellowwww')
})
server.listen(PORT,()=> console.log(`server running on Port: ${PORT}`))