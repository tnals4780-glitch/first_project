// =========================================================
// 개인정보 수정 화면 - 새 비밀번호 확인 검사
// (DOM 시간에 배운 내용만 사용합니다. 수정하지 않아도 됩니다)
// =========================================================

const editForm = document.querySelector('#editForm');
const newPassword = document.querySelector('#newPassword');
const newPassword2 = document.querySelector('#newPassword2');
const pwHint = document.querySelector('#pwHint');

// 새 비밀번호 두 칸이 같은지 검사
// - 두 칸 모두 비어 있으면 "비밀번호를 안 바꾸는 것"이므로 통과
function checkNewPassword() {
  if (newPassword.value === '' && newPassword2.value === '') {
    pwHint.textContent = '';
    pwHint.className = 'form-hint';
    return true;
  }

  if (newPassword.value === newPassword2.value) {
    pwHint.textContent = '새 비밀번호가 일치합니다.';
    pwHint.className = 'form-hint ok';
    return true;
  }

  pwHint.textContent = '새 비밀번호가 일치하지 않습니다.';
  pwHint.className = 'form-hint error';
  return false;
}

newPassword.addEventListener('input', checkNewPassword);
newPassword2.addEventListener('input', checkNewPassword);

editForm.addEventListener('submit', function (event) {
  if (!checkNewPassword()) {
    event.preventDefault();
    alert('새 비밀번호 확인이 일치하지 않습니다.');
    newPassword2.focus();
  }
});
