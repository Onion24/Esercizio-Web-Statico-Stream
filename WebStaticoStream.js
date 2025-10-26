const http = require("http");
const fs = require("fs");
const path = require("path");

const hostname = "127.0.0.1";
const port = 8080;

const server = http.createServer((req, res) => {
  console.log(`Richiesta ricevuta: ${req.url}`);

  let filePath = "";
  let ext = path.extname(req.url);

  if (!ext) {
    const pageName = req.url === "/" ? "index" : req.url.slice(1);
    filePath = path.join(__dirname, "html", `${pageName}.html`);
    ext = ".html";
  } else {
    const fileName = path.basename(req.url);
    switch (ext) {
      case ".html":
        filePath = path.join(__dirname, "html", fileName);
        break;
      case ".css":
        filePath = path.join(__dirname, "css", fileName);
        break;
      case ".js":
        filePath = path.join(__dirname, "js", fileName);
        break;
      case ".jpg":
      case ".jpeg":
      case ".png":
        filePath = path.join(__dirname, "img", fileName);
        break;
      case ".mp4":
        filePath = path.join(__dirname, "video", fileName);
        break;
      default:
        res.writeHead(415, { "Content-Type": "text/html" });
        res.end("<h1>Tipo di file non supportato</h1>");
        return;
    }
  }

  let contentType = "text/html";
  switch (ext) {
    case ".css":
      contentType = "text/css";
      break;
    case ".js":
      contentType = "application/javascript";
      break;
    case ".jpg":
    case ".jpeg":
      contentType = "image/jpeg";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".mp4":
      contentType = "video/mp4";
      break;
  }

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>Errore 404: pagina non trovata</h1>");
      return;
    }

    const stream = fs.createReadStream(filePath);
    res.writeHead(200, { "Content-Type": contentType });
    stream.pipe(res);
    });
  });
;

server.listen(port, hostname, () => {
  console.log(`Server in esecuzione su http://${hostname}:${port}/`);
});
