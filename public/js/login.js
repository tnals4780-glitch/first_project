// =========================================================
// 로그인 화면 - 회원 유형 선택 & 모달 열고 닫기
// (DOM 시간에 배운 내용만 사용합니다. 수정하지 않아도 됩니다)
// =========================================================


// ---------- 1. 회원 유형(일반/관리자)에 따라 버튼 바꾸기 ----------
const loginBtn = document.querySelector('#loginBtn');
const typeRadios = document.querySelectorAll('input[name="loginType"]');

function updateLoginButton() {
  const selected = document.querySelector('input[name="loginType"]:checked');

  if (selected.value === 'admin') {
    loginBtn.textContent = '관리자 로그인';
    loginBtn.className = 'btn btn-dark btn-block';
  } else {
    loginBtn.textContent = '로그인';
    loginBtn.className = 'btn btn-primary btn-block';
  }
}

typeRadios.forEach(function (radio) {
  radio.addEventListener('change', updateLoginButton);
});
updateLoginButton(); // 처음 화면이 열릴 때도 한 번 맞춰 줌


// ---------- 2. 모달 열기 ----------
// data-open-modal="모달id" 가 붙은 링크를 누르면 그 모달이 열립니다.
const openLinks = document.querySelectorAll('[data-open-modal]');

openLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault(); // 링크(#)로 이동하지 않게 막기

    const modal = document.querySelector('#' + link.dataset.openModal);
    resetModal(modal);
    modal.classList.add('show');
    modal.querySelector('input').focus(); // 첫 입력칸에 커서
  });
});


// ---------- 3. 모달 닫기 ----------
function closeModal(modal) {
  modal.classList.remove('show');
}

// 모달을 다시 열 때 이전 입력값과 결과를 지워 주는 함수
function resetModal(modal) {
  modal.querySelector('form').reset();
  const resultBox = modal.querySelector('.result-box');
  resultBox.className = 'result-box';
  resultBox.textContent = '';
}

const modals = document.querySelectorAll('.modal');

modals.forEach(function (modal) {
  // X 버튼
  modal.querySelector('[data-close-modal]').addEventListener('click', function () {
    closeModal(modal);
  });

  // 모달 바깥(어두운 배경) 클릭
  modal.addEventListener('click', function (event) {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

// ESC 키
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    modals.forEach(closeModal);
  }
});


// ---------- 4. 결과 상자에 메시지 보여 주기 (find-id.js, find-pw.js 에서 사용) ----------
// - success 가 true  : 회색 상자 + 파란 글씨로 강조
// - success 가 false : 빨간 상자에 안내 문구
function showResult(resultBox, success, title, value) {
  if (success) {
    resultBox.className = 'result-box show';
    resultBox.textContent = title;

    const strong = document.createElement('strong');
    strong.textContent = value;
    resultBox.appendChild(strong);
  } else {
    resultBox.className = 'result-box show fail';
    resultBox.textContent = title;
  }
}
