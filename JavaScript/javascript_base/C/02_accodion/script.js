/* 
클래스명 관련 함수 
대상.classList.add('클래스명');
대상.classList.remove('클래스명');

대상.classList.toggle('클래스명');

대상의 부모       : 대상.parentElement
대상의 자식들      : 대상.children
대상의 이전요소    : 대상.previousElementSibling
대상의 다음요소    : 대상.nextElementSibling
대상의 형제 자매   : 대상.parentElement.children(대상포함 형제 자매들) 배열이 아님
자신 제외 형제 자매(jquery - 대상.siblings) : 대상.
*/

let panelQuestion = document.querySelectorAll('.panel-question');
let btnCollapse = document.querySelector('#btn-collapse');

/* 
panelQuestion 클릭하면 할일
모든 panelQuestion에서 active 제거
클릭한 그 panelQuestion에만 active 추가
*/
panelQuestion.forEach((item) => {
  item.addEventListener('click', () => {
    for(let pq of panelQuestion){
      // pq.classList.remove('active');
    }
    item.classList.toggle('active');
    // collapseAll();
    // 클릭한 그 요소외에 나머지 div 선택 active 제거
    [...item.parentElement.children].forEach((q) => {
      if(q !== item){
        q.classList.remove('active');
      }
    });
  });
});
btnCollapse.addEventListener('click', () => {
  collapseAll();
});

/* let collapseAll = ()=>{
  for(let pq of panelQuestion){
    pq.classList.remove('active');
  }
}; */
collapseAll();

function collapseAll(){
  for(let pq of panelQuestion){
    pq.classList.remove('active');
  }
}