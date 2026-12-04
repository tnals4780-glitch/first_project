// =========================================================
// 회원 탈퇴 화면 - 동의 체크 & 한 번 더 확인
// (DOM 시간에 배운 내용만 사용합니다. 수정하지 않아도 됩니다)
// =========================================================

const withdrawForm = document.querySelector('#withdrawForm');
const agree = document.querySelector('#agree');

withdrawForm.addEventListener('submit', function (event) {
  // 1) 동의 체크를 안 했으면 막기
  if (!agree.checked) {
    event.preventDefault();
    alert('탈퇴 안내에 동의해 주세요.');
    return;
  }

  // 2) 정말 탈퇴할지 한 번 더 물어보기
  const ok = confirm('정말 탈퇴하시겠습니까?\n삭제된 정보는 되돌릴 수 없습니다.');
  if (!ok) {
    event.preventDefault();
  }
});
