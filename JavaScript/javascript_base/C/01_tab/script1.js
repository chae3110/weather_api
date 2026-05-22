let tabMenu = document.querySelectorAll('.tab-menu a');
let tabContent = document.querySelectorAll('#tab-content > div');
let highLight = document.querySelector('.highlight');

tabMenu.forEach((item, idx) => {
  item.addEventListener('click', (e)=>{
    // 클릭 이벤트 일어난 그 요소의 기본 기능 막기
    // 대상.preventDefault()
    console.log(idx);
    e.preventDefault();

    // 모든 a태그에서 active 제거, 클릭한 그 요소에만 active 추가
    tabMenu.forEach(tm=>{
      tm.classList.remove('active');
    });
      // setTimeout(할일, 시간);
      setTimeout(()=>{
        e.target.classList.add('active')
      }, 200);
    
    tabContent.forEach((tc)=>{
      tc.classList.remove('active');
    });
    tabContent[idx].classList.add('active');

    // Highlight 이동시키기
    // 대상.offsetLeft 대상의 위치(가까운 부모가 기준)
    // 대상.getBoundingClientRect().left
    
    // 요소의 너비
    // 대상.getBoundingClientRect().width // 소수점 단위
    // 대상.offsetWidth // 반올림

    console.log(e.target.getBoundingClientRect().left);
    console.log(e.target.getBoundingClientRect().width);
    console.log(e.target.offsetWidth);
    console.log(e.target.offsetLeft);

    let newLeft = e.target.offsetLeft;
    let newWidth = e.target.offsetWidth;
    highLight.style.left = `${newLeft}px`;
    highLight.style.width = `${newWidth}px`;
  });
});