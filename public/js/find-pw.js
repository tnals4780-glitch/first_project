// =========================================================
// 비밀번호 찾기 모달 - fetch() 로 서버와 비동기 통신
//
// ★ 아이디 찾기(find-id.js)를 완성한 뒤, 같은 방법으로 도전해 보세요. ★
//   TODO 부분을 채워 보세요.
// =========================================================

const findPwForm = document.querySelector('#findPwForm');
const findPwResult = document.querySelector('#findPwResult');

// "임시 비밀번호 받기" 버튼을 눌렀을 때
findPwForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  // 1) 입력한 값 꺼내기
  const userid = document.querySelector('#findPwUserid').value;
  const name = document.querySelector('#findPwName').value;
  const email = document.querySelector('#findPwEmail').value;

  // 2) TODO: fetch() 로 서버에 요청 보내기
  //    - 주소   : /find-pw
  //    - 방식   : POST
  //    - 보낼 값: { userid: userid, name: name, email: email }  (JSON 형태)


  // 3) TODO: 서버가 보낸 응답(JSON)을 꺼내기


  // 4) TODO: 응답 결과에 따라 showResult() 호출하기
  //    - 확인됐으면  : showResult(findPwResult, true,  '임시 비밀번호는', 임시비밀번호)
  //    - 못 찾았으면 : showResult(findPwResult, false, 안내 문구)

});
