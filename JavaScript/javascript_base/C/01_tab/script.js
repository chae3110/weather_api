/* 
클래스명 제어
클래스명 추가
대상.classList.add('클래스명');
대상.classList.add('클래스명', '클래스명');

클래스명 제거
대상.classList.remove('클래스명');

attribute 함수
대상.getAttribute('속성명') // 값을 가져오기
let C = A.getAttribute('B') // A의 B라는 속성의 값을 C에 할당(저장)
*/
document.querySelector('h1').classList.add('title', 'logo');
document.querySelector('h2').classList.remove('subtitle');

/*
탭메뉴를 클릭하면 관련 내용이 나타나고
하이라이트 배경이 활성화된 메뉴위치로 이동합니다.
*/

/* 탭메뉴를 클릭하면 탭컨텐트의 모든 div에서 active 제거한다. */
let tabMenu = document.querySelectorAll('.tab-menu a');
let tabContent = document.querySelectorAll('#tab-content > div');
/* for(let i = 0; i < tabMenu.length; i++){
  tabMenu[i].addEventListener('click', () => {
    for(let x = 0; x < tabContent.length; x++){
      tabContent[x].classList.remove('active');
    }
  });
} */

tabMenu.forEach((item) => {
  item.addEventListener('click', (e)=>{
    // 클릭 이벤트 일어난 그 요소의 기본 기능 막기
    // 대상.preventDefault()
    e.preventDefault();

    // 모든 a태그에서 active 제거, 클릭한 그 요소에만 active 추가
    
    tabMenu.forEach(tm=>{
      tm.classList.remove('active');
    });
      e.target.classList.add('active');
    
    tabContent.forEach((tc)=>{
      tc.classList.remove('active');
    });
    // 아이디 tabs-2에 active 클래스명 추가
    let target = e.target.getAttribute('href');
    console.log(target);
    document.querySelector(target).classList.add('active');

  });
});