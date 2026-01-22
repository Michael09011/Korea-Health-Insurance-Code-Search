const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // 루트 경로는 index.html로 리다이렉트
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // 보안: 경로 공격 방지
    filePath = path.join(__dirname, filePath);
    
    // 파일 확장자 추출
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'text/plain';
    
    // CORS 헤더 설정
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Content-Type', contentType);
    
    // 파일 읽기 및 응답
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('404 - File Not Found');
            } else {
                res.writeHead(500);
                res.end('500 - Server Error');
            }
        } else {
            res.writeHead(200);
            res.end(data);
        }
    });
});

server.listen(PORT, () => {
    console.log(`🌍 웹 서버가 실행 중입니다!`);
    console.log(`📍 http://localhost:${PORT}`);
    console.log(`\n브라우저에서 http://localhost:${PORT} 를 열어주세요`);
    console.log(`\n종료하려면 Ctrl + C 를 누르세요\n`);
});
