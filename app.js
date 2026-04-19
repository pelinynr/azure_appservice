const express = require("express");
const app = express();

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="tr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Azure App Service Lab</title>
      <style>
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f2f6ff;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .card {
          background: white;
          padding: 32px 40px;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          text-align: center;
        }
        h1 { margin-bottom: 10px; }
        p { margin: 6px 0; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Pelin YENER</h1>
        <p>Öğrenci No: 231001053</p>
        <p> Render Web App Service + GitHub Entegrasyonlu CI/CD Lab</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
    console.log(`Uygulama ${port} portunda çalışıyor.`);
});