// =========================================================
// 로그인 / 관리자 확인 미들웨어
// - 라우터 앞에 끼워 넣어서 "들어갈 자격이 있는지" 먼저 검사합니다.
//
// ★ TODO [STEP 4] 를 채우기 전까지는 누구나 통과합니다.
// =========================================================

// 로그인한 사람만 통과
function isLoggedIn(req, res, next) {
  // TODO [STEP 4]:
  //   - 세션에 로그인 정보(req.session.user)가 있으면 → 통과 (next)
  //   - 없으면 → 로그인 화면(/login)으로 보내기
  if (req.session.user){
    return next();
  }
  // 로그인 정보가 없으면? -> 로그인 화면으로 이동
  res.redirect('/login');

}

// 관리자만 통과
function isAdmin(req, res, next) {
  // TODO [STEP 4]:
  //   - 로그인했고, 권한(role)이 'admin' 이면 → 통과 (next)
  //   - 아니면 → 로그인 화면(/login)으로 보내기
  if (req.session.user && req.session.user.role === 'admin' ){
    return next();
  }
  // 로그인 정보가 없으면? -> 로그인 화면으로 이동
  res.redirect('/login');

}

module.exports = { isLoggedIn, isAdmin };
