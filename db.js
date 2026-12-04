// =========================================================
// MySQL 연결 설정 (완성되어 있어요)
//
// - 연결 정보는 .env 파일에서 읽어 옵니다.
//   → .env.example 을 복사해 .env 를 만들고 DB_PASSWORD 를 내 비밀번호로 고치세요.
// - pool(풀): 연결을 여러 개 미리 만들어 두고 돌려 쓰는 방식
//
// [사용법]  다른 파일에서
//   const db = require('../db');
//   const [rows] = await db.query('SELECT ...', [값1, 값2]);
// =========================================================

const mysql = require('mysql2/promise');

// Pool : DB와 연결할 수 있는 객체정보를 미리 만들어 두고 "빌려 쓰고 반납"하는 방식
// why? 연결을 매번 새롭게 만드는 행위 -> 속도 저하 
// connect(), end() 와 같은 생성과 종료 관련 실행문을 따로 작성 X



// process.env.____ : .env 파일에서 읽어오는 방식
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10, // 동시에 빌려줄 수 있는 연결 최대 개수 // Limit를 설정 해서 서비스 사용 제한
});

module.exports = pool;
