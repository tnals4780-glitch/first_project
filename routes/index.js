// =========================================================
// 메인 / 로그인 / 로그아웃 / 회원가입 / 아이디·비밀번호 찾기
//
// ★ TODO 표시가 있는 곳을 GUIDE.md 의 STEP 순서대로 채워 보세요.
// ★ "아직 만들지 않은 기능입니다" 줄은 기능을 완성하면 지우세요.
// =========================================================

const express = require('express');
const db = require('../db');

const router = express.Router();


// ---------------------------------------------------------
// 메인 화면  (완성)
// ---------------------------------------------------------
router.get('/', function (req, res) {
  res.render('index');
});


// ---------------------------------------------------------
// 회원가입  [STEP 2]
// ---------------------------------------------------------

// 회원가입 화면 보여주기  (완성)
router.get('/join', function (req, res) {
  res.render('join');
});

// 회원가입 처리
//  흐름 : 입력값 꺼내기 -> 일치여부검사 -> 중복검사 -> 저장 -> 로그인 화면 이동
// - async(기다리는 구간 표시) /await(기다림)
//        : 시간이 오래 걸리는 작업이 끝날 때까지 코드의 실행을 잠시 기다리게 하는 역할
//        ex) DB 조회, API 통신과 같은 작업
//        -> 위에서 아래로 순서대로 읽히도록 구현

router.post('/join', async function (req, res) {
  // TODO [STEP 2]:
  //   1) req.body 에서 입력값 꺼내기 (userid, password, password2, name, email, phone)
    let userid = req.body.userid;
    let password = req.body.password;
    let password2 = req.body.password2;
    let name = req.body.name;
    let email = req.body.email;
    let phone = req.body.phone;

    console.log(userid,password,password2,name,email,phone);

  //   2) 비밀번호와 비밀번호 확인이 다르면 → 에러 문구와 함께 join 화면 다시 보여주기
    if (password !== password2){
      return res.render('join', {error:"비밀번호가 일치하지 않습니다!"});
  }
  //   3) 같은 아이디가 이미 있는지 DB에서 확인 (SELECT)
  //      → 있으면 에러 문구와 함께 join 화면 다시 보여주기
    let sql_select = "select userid from members where userid = ?";
    const [rows] = await db.query(sql_select, [userid]);

    if(rows.length > 0){
      return res.render("join", {error : "이미 사용중인 아이디 입니다."})
    }

  //   4) DB에 회원 정보 저장 (INSERT)

    let sql = "insert into members (userid, password, name, email, phone) values(?,?,?,?,?)";
    await db.query(sql, [userid, password, name, email, phone || null]); // phone만 적어도 되나 type 떄문에 에러 발생 될 수 있어서 입력

  //   5) 로그인 화면으로 이동 → /login?joined=1
  // res.send('아직 만들지 않은 기능입니다: POST /join');

  // 브라우저에 '이제 /login 페이지로 이동해!' 라고 응답
    res.redirect("/login?joined=1");
});


// ---------------------------------------------------------
// 로그인  [STEP 2, STEP 3]
// ---------------------------------------------------------

// 로그인 화면 보여주기
router.get('/login', function (req, res) {
  // TODO [STEP 2]:
  //   회원가입 직후 /login?joined=1 로 들어왔다면
  //   message 에 '회원가입이 완료되었습니다. 로그인해 주세요.' 를 넣어 보세요.
  let message = '';

  if(req.query.joined){
  // 보내주는 값이 1 이면 true
    message = '회원가입이 완료되었습니다. 로그인해주세요.';
  };
  res.render('login', { message: message });
});

// 로그인 처리 (연결될 파일 : login.ejs )
router.post('/login',async function (req, res) {
  // TODO [STEP 3]:
  //   1) req.body 에서 loginType, userid, password 꺼내기
      // let loginType = req.body.loginType
      // let userid = req.body.userid
      // let password = req.body.password
      let {loginType,userid,password} = req.body;
      console.log(loginType, userid, password);

  //   2) 아이디 + 비밀번호 + 권한(role = loginType)이 모두 맞는 회원 찾기 (SELECT)
      let sql = "select * from members where role = ? and userid = ? and password= ?"
      const [rows] = await db.query(sql,[loginType,userid,password]);
      console.log(rows);
  
  
  //   3) 못 찾았으면 → 에러 문구와 함께 login 화면 다시 보여주기
    if(rows.length == 0){
      // let error = '아이디나 비밀번호를 확인해 주세요.'
      return res.render('login', { 
        error: "아이디 또는 비밀번호가 올바르지 않습니다.",
        userid : userid,
        loginType: loginType,
       });
    }

  //   4) 찾았으면 → req.session.user 에 로그인 정보 저장 (비밀번호는 저장하지 않기!)
      const member = rows[0];
      req.session.user = {
        id : member.id,
        userid : member.userid,
        name : member.name,
        role : member.role,
      } // role, 를 안붙여도 되나, javascript 문법상 마지막에 ',' 붙여줌
      


  //   5) 관리자면 /admin/members 로, 일반 회원이면 / 로 이동
  // res.send('아직 만들지 않은 기능입니다: POST /login');
  if(member.role == 'admin'){
    return res.redirect('/admin/members');
  }
// ERR_HTTP_HEADERS_SENT 에러 : retuen으로 행을 끝내줘야 아래행이 실행이 안되는데, return없이 실행할 경우 redirect가 2번 실행되며발생하는 오류
  res.redirect('/');

// 방법1) if 값에 return으로 넣어줘서 끝낸 후 아래에 실행코드 작성
// 방법2) if, else로 작성해도 됨


});


// ---------------------------------------------------------
// 로그아웃  [STEP 3]
// ---------------------------------------------------------
router.get('/logout', function (req, res) {
  // TODO [STEP 3]:
  //   세션을 삭제(destroy)한 뒤 메인(/)으로 이동
  req.session.destroy(function(){
    res.redirect('/');
  });
  // res.send('아직 만들지 않은 기능입니다: GET /logout');
});


// ---------------------------------------------------------
// 아이디 찾기  [STEP 9]  (fetch 로 요청 → JSON 으로 응답)
// 흐름
// 1. find-id.js 파일에서 fetch()로 아이디 찾기 요청
// 2. index.js 파일의 router.post('/find-id')에서는 DB조회
// 3. 결과값을 json 형태로 만들어서 find-id.js파일로 응답
// ---------------------------------------------------------
router.post('/find-id', async function (req, res) {
  // TODO [STEP 9]:
  //   1) req.body 에서 name, email 꺼내기
  const { name, email }= req.body;
  

  //   2) 이름 + 이메일이 맞는 일반 회원(role = 'user')의 아이디 찾기 (SELECT)
  let sql = 'select userid from members where name=? and email=? and role="user" ';
  const [rows] = await db.query(sql,[name,email]);
  
  //   3) 못 찾았으면 → { success: false, message: '일치하는 회원이 없습니다.' }
  //      찾았으면   → { success: true, userid: 찾은 아이디 }
  //      ※ 화면을 보여주는 게 아니라 res.json() 으로 "데이터"를 보냅니다.
  if (rows.length===0){
    return res.json({success: false, message: '일치하는 회원이 없습니다.'});
  }
  res.json({ success: true, userid: rows[0].userid});
});


// ---------------------------------------------------------
// 비밀번호 찾기  [STEP 10 - 도전]  (fetch 로 요청 → JSON 으로 응답)
// ---------------------------------------------------------
router.post('/find-pw', async function (req, res) {
  // TODO [STEP 10]:
  //   1) req.body 에서 userid, name, email 꺼내기
  //   2) 세 값이 모두 맞는 일반 회원 찾기 (SELECT)
  //   3) 못 찾았으면 → { success: false, message: '일치하는 회원이 없습니다.' }
  //   4) 찾았으면 → 임시 비밀번호를 만들어 DB에 저장 (UPDATE)
  //                → { success: true, tempPassword: 임시 비밀번호 }

  res.json({ success: false, message: '아직 만들지 않은 기능입니다: POST /find-pw' });
});


module.exports = router;

