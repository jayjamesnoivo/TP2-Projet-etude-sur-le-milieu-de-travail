const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <html>
      <head>
        <title>TP2 Docker</title>
        <style>
          body {
            font-family: Arial;
            background-color: #121212;
            color: white;
            text-align: center;
            padding-top: 50px;
          }
          h1 {
            color: #00ffcc;
          }
          .box {
            border: 1px solid #00ffcc;
            padding: 20px;
            margin: auto;
            width: 50%;
            border-radius: 10px;
          }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>TP2 - Application Node.js Dockerisée</h1>
          <p>✅ Mon application fonctionne dans Docker</p>
          <p>📦 Port utilisé : ${PORT}</p>
        </div>
      </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});