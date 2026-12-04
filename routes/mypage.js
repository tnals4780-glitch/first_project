// =========================================================
// 마이페이지 / 개인정보 수정 / 회원 탈퇴
// - 이 라우터의 모든 주소는 로그인한 사람만 들어올 수 있습니다.
//
// ★ TODO 표시가 있는 곳을 GUIDE.md 의 STEP 순서대로 채워 보세요.
// ★ "아직 만들지 않은 기능입니다" 줄은 기능을 완성하면 지우세요.
// =========================================================

const express = require('express');
const db = require('../db');
const { isLoggedIn } = require('../middlewares/auth');

const router = express.Router();

// 이 라우터 전체에 "로그인 확인" 미들웨어 적용  [STEP 4 에서 완성]
router.use(isLoggedIn);


// 로그인한 회원의 최신 정보를 DB에서 가져오는 함수  (완성)
// 사용법: const member = await findMember(req.session.user.id);
async function findMember(id) {
  const [rows] = await db.query('SELECT * FROM members WHERE id = ?', [id]);
  return rows[0];
}


// ---------------------------------------------------------
// 마이페이지 (내 정보 보기)  [STEP 5]
// ---------------------------------------------------------
router.get('/', async function (req, res) {
  // TODO [STEP 5]:
  //   1) findMember() 로 로그인한 회원 정보 가져오기
  const member = await findMember(req.session.user.id);
  //   2) mypage 화면에 user 로 넘겨서 보여주기
  
  //   3) (STEP 6 이후) /mypage?updated=1 로 들어왔다면 message 도 함께 넘기기
  let message="";
  //  updated의 값이 들어왔다면 True
  if(req.query.updated){
    message ="회원 정보가 수정되었습니다.";
  }

  //    res.locals.user 에는 session 의 정보를 저장한 상태
  //    render에서 같은 이름 (user)으로 전달하면 이쪽이 우선적으로 전달
  res.render('mypage', {user:member, message:message});
  


  // res.send('아직 만들지 않은 기능입니다: GET /mypage');
});


// ---------------------------------------------------------
// 개인정보 수정  [STEP 6]
// ---------------------------------------------------------

// 수정 화면 보여주기
router.get('/edit', async function (req, res) {
  // TODO [STEP 6]:
  //   로그인한 회원 정보를 가져와서 edit 화면에 user 로 넘기기
  //   (입력칸에 현재 정보가 미리 채워집니다)
  const member = await findMember(req.session.user.id);
  res.render('edit', {user : member});
  // res.send('아직 만들지 않은 기능입니다: GET /mypage/edit');
});


// 수정 처리
router.post('/edit', async function (req, res) {
  // TODO [STEP 6]:
  //   1) req.body 에서 name, email, phone, newPassword, newPassword2, currentPassword 꺼내기 (실습)
    // 한줄로 저장하는 방법 활용해 보기!
  const {name,email,phone,newPassword,newPassword2,currentPassword } = req.body;


  //   2) 현재 비밀번호가 DB의 비밀번호와 다르면 → 에러 문구와 함께 edit 화면 다시 보여주기
  const member = await findMember(req.session.user.id);
  // session : 로그인 했을 떄 저장되는 정보
  
  if (currentPassword !== member.password){
   return res.render("edit", {error : "현재 비밀번호가 올바르지 않습니다"});
  };

  //   3) 새 비밀번호를 입력했는데 두 칸이 다르면 → 에러

  //   4) 새 비밀번호를 비워 두었으면 기존 비밀번호를 그대로 사용
      const password = newPassword ? newPassword : member.password; // 삼항연산자 

  //   5) DB 수정 (UPDATE) - 'update 테이블명 set 변경할 컬럼명 = 데이터, .... where 컬럼명 = 값;
      let sql = 'update members set name=?, email=?, phone=?, password=? where id=?'
      await db.query(sql,[name,email,phone,password,member.id])

  //   6) 세션에 저장된 이름(req.session.user.name)도 새 이름으로 바꾸기
      req.session.user.name = name;

  //   7) /mypage?updated=1 로 이동
      res.redirect("/mypage?updated=1");
  // res.send('아직 만들지 않은 기능입니다: POST /mypage/edit');
});


// ---------------------------------------------------------
// 회원 탈퇴  [STEP 7]
// ---------------------------------------------------------

// 탈퇴 화면 보여주기  (완성)
router.get('/withdraw', function (req, res) {
  res.render('withdraw');
});

// 탈퇴 처리
router.post('/withdraw', async function (req, res) {
  // TODO [STEP 7]:
  //   1) req.body 에서 password 꺼내기
  const {password} = req.body;
  //   2) DB의 비밀번호와 다르면 → 에러 문구와 함께 withdraw 화면 다시 보여주기
  const member = await findMember(req.session.user.id);
  if(password !==member.password){
    let error = "비밀번호가 올바르지 않습니다."
    return res.render('withdraw',{error : error})
  };
 
  //   3) DB에서 회원 삭제 (DELETE)
  //     -> delete from 테이블명 : 테이블 내 모든 행의 데이터를 삭제 (전체삭제) 
  //     -> delete from 테이블 명 where 컬럼명 = 값 : 테이블 내 데이터 중 특정 값을 삭제 (1개 삭제)
    let sql = "delete from members where id =?";
    await db.query(sql, [member.id]);
    
  //   4) 세션 삭제 후 메인(/)으로 이동
  req.session.destroy( function(){
  // 세션이 삭제되면 가로 함수가 실행됨
    res.redirect("/");
  });
  // res.send('아직 만들지 않은 기능입니다: POST /mypage/withdraw');
  // render = 데이터를 보내줄 수 있고, redirect는 데이터를 보내줄 수 없고, 받을 수 만 있음.
});


module.exports = router;
