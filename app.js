// =========================================================
// 회원관리 시스템 - 서버 시작 파일
//
// 실행: npm run dev   (코드를 저장하면 서버가 자동으로 다시 켜져요)
// 접속: http://localhost:3000
//
// ★ TODO 표시가 있는 곳은 GUIDE.md 를 보면서 직접 채웁니다.
// =========================================================

require('dotenv').config({ quiet: true }); // .env 파일의 값을 process.env 로 불러오기

const express = require('express');
const session = require('express-session');
const path = require('path');

const indexRouter = require('./routes/index');
const mypageRouter = require('./routes/mypage');
const adminRouter = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;


// ---------- 1. 화면(EJS) 설정 ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


// ---------- 2. 기본 미들웨어 ----------
app.use(express.static(path.join(__dirname, 'public'))); // CSS·JS 파일
app.use(express.urlencoded({ extended: false }));         // form 데이터 → req.body
app.use(express.json());                                  // fetch(JSON) 데이터 → req.body


// ---------- 3. 세션 설정 ----------
// 기본적으로 HTTP는 요청이 끝나면 응답하고 연결을 종료하는 특성(연결에 대한 유지x)
// -> 세션과 쿠키라는 기술을 활용해서 유저의 상태정보를 유지하도록 구현
// -> 세션 : 서버에 저장하는 기술
// -> 쿠키 : 클라이언트(브라우저)에 저장하는 기술
// -> 회원별 '사물함(세선)'을 만들고, '사물함 열쇠 키(쿠키)'를 제공
//    브라우저에서는 사물함 열쇠 키를 가지고 서버쪽에 전달 -> 서버 내 사물함(세션)에 접근


// TODO [STEP 3]: express-session 미들웨어를 설정하세요.
//   - secret 은 .env 의 SESSION_SECRET 값을 사용합니다.
//   - 로그인 유지 시간은 1시간으로 해 보세요.
//  사용할 수 있도록 세션을 설정하고-그 쿠키 설정 까지
app.use(session({
  secret : process.env.SESSION_SECRET, // 쿠키를 위조하지 못하게 서명할 때 쓰는 비밀 키
  resave : false, // 바뀐 게 없어도 요청마다 다시 저장할지 설정 - > false(불필요한 저장 방지)
  saveUninitialized : false, // 아무것도 안 넣은 빈 세션도 저장할지 설정 -> false
  cookie : {
    httpOnly : true, // 브라우저 내 JavaScript로 쿠키를 읽지 못하게 설정 -> 보안
    maxAge : 1000 * 60 * 60, // 쿠키 유효 시간(밀리초)= 1초(1000) * 60 * 60 = 1시간
  }
}));


// ---------- 4. 모든 화면에 로그인 정보(user) 넘겨주기 ----------
// TODO [STEP 3]: req.session.user 를 res.locals.user 에 넣는 미들웨어를 만드세요.
//   → 이걸 해야 상단 메뉴가 "로그인 전/후" 모양으로 바뀝니다.

// res.locals 에 저장된 값은 모든 res.render() 화면에서 바로 사용할 수 있도록 지원하는 속성
app.use(function(req, res, next){
  res.locals.user = req.session.user;
  next(); // 다음 미들웨어/라우터로 넘겨주는 기능
});


// ---------- 5. 라우터 연결 ----------
app.use('/', indexRouter);          // 메인, 로그인, 회원가입, 아이디/비밀번호 찾기
app.use('/mypage', mypageRouter);   // 마이페이지, 정보 수정, 탈퇴
app.use('/admin', adminRouter);     // 관리자 회원 목록


// ---------- 6. 없는 주소로 들어왔을 때 (404) ----------
app.use(function (req, res) {
  res.status(404).send('페이지를 찾을 수 없습니다. <a href="/">메인으로</a>');
});

// ---------- 7. 서버 오류 처리 (500) ----------
app.use(function (err, req, res, next) {
  console.error(err);
  res.status(500).send('서버에서 오류가 발생했습니다. 터미널 로그를 확인하세요. <a href="/">메인으로</a>');
});


app.listen(PORT, function () {
  console.log(`서버 실행 중 → http://localhost:${PORT}`);
});
