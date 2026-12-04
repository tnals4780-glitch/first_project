// =========================================================
// 관리자 - 회원 목록 조회
// - 이 라우터의 모든 주소는 관리자만 들어올 수 있습니다.
//
// ★ TODO 표시가 있는 곳을 GUIDE.md 를 보면서 채워 보세요.
// =========================================================

const express = require('express');
const db = require('../db');
const { isAdmin } = require('../middlewares/auth');

const router = express.Router();

// 이 라우터 전체에 "관리자 확인" 미들웨어 적용  [STEP 4 에서 완성]
router.use(isAdmin);


// ---------------------------------------------------------
// 회원 목록  [STEP 8]
// ---------------------------------------------------------
router.get('/members', async function (req, res) {
  // TODO [STEP 8]:
  //   1) 모든 회원을 번호(id) 순서로 가져오기 (SELECT)
  //      ※ 비밀번호는 화면에 필요 없으니 꺼내지 않기
  let sql = 'select id, userid, name, email, phone, role, created_at from members order by id';
  const [rows] = await db.query(sql);
  console.log(rows);
  
  //   2) admin/members 화면에 members 로 넘겨서 보여주기

  // res.send('아직 만들지 않은 기능입니다: GET /admin/members');
  res.render("admin/members", {members : rows});
});


module.exports = router;
