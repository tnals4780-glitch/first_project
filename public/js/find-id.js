// =========================================================
// 아이디 찾기 모달 - fetch() 로 서버와 비동기 통신
//
// ★ 이 파일은 수업 시간에 직접 완성합니다. ★
//   TODO 부분을 채워 보세요.
//   (모달 열기/닫기와 showResult 함수는 login.js 에 이미 있어요)
// =========================================================

const findIdForm = document.querySelector('#findIdForm');
const findIdResult = document.querySelector('#findIdResult');

// "찾기" 버튼을 눌렀을 때
findIdForm.addEventListener('submit', async function (event) {
  // form 이 전송되면서 페이지가 새로고침되는 것을 막습니다.
  event.preventDefault();

  // 1) 입력한 값 꺼내기
  const name = document.querySelector('#findIdName').value;
  const email = document.querySelector('#findIdEmail').value;

  // 2) TODO: fetch() 로 서버에 요청 보내기
  //    - 주소   : /find-id
  //    - 방식   : POST
  //    - 보낼 값: { name: name, email: email }  (JSON 형태)
  const res = await fetch("/find-id", 
    {
      method : "post",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify({ name: name, email: email }) // --> "{'name':'___','email':'___'}" 로 변환
    }
  );


  // 3) TODO: 서버가 보낸 응답(JSON)을 꺼내기
  // 서버로 데이터를 보낼 떄 -> 객체를 문자열로 변환(JSON.stringfy() )
  // 서버에서 데이터를 받을 떄 -> 문자열에서 객체로 변환( res.json() )

  // data 변수에는 서버에서 응답해주는 데이터를 저장
  // ex) data = {'userid':'hong123'}
  const data = await res.json();

  console.log(data);
  


  // 4) TODO: 응답 결과에 따라 showResult() 호출하기
  //    - 찾았으면    : showResult(findIdResult, true,  '회원님의 아이디는', 아이디)
  //    - 못 찾았으면 : showResult(findIdResult, false, 안내 문구)
  if(data.success){
    showResult(findIdResult, true, "회원님의 아이디는", data.userid);
  }else{
    showResult(findIdResult, false, data.message);
  }
});
