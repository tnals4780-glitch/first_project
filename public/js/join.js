// =========================================================
// 회원가입 화면 - 비밀번호 확인 검사
// (DOM 시간에 배운 내용만 사용합니다. 수정하지 않아도 됩니다)
// =========================================================

const joinForm = document.querySelector('#joinForm');
const password = document.querySelector('#password');
const password2 = document.querySelector('#password2');
const pwHint = document.querySelector('#pwHint');

// 두 비밀번호가 같은지 검사해서 안내 문구를 바꿔 주는 함수
function checkPassword() {
  if (password2.value === '') {
    pwHint.textContent = '';
    pwHint.className = 'form-hint';
    return false;
  }

  if (password.value === password2.value) {
    pwHint.textContent = '비밀번호가 일치합니다.';
    pwHint.className = 'form-hint ok';
    return true;
  }

  pwHint.textContent = '비밀번호가 일치하지 않습니다.';
  pwHint.className = 'form-hint error';
  return false;
}

// 입력할 때마다 검사
password.addEventListener('input', checkPassword);
password2.addEventListener('input', checkPassword);

// 가입하기 버튼을 눌렀을 때, 비밀번호가 다르면 서버로 보내지 않음
joinForm.addEventListener('submit', function (event) {
  if (!checkPassword()) {
    event.preventDefault();
    alert('비밀번호 확인이 일치하지 않습니다.');
    password2.focus();
  }
});
