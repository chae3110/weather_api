// 변수 지정
const slides = document.querySelectorAll('.slide-container li');
let currentIdx = 0;

/* slides.forEach((img)=>{
  img.classList.add('active');
}); */

setInterval(()=>{
  /* let nextIdx = currentIdx + 1;
  if(nextIdx === 5){
    nextIdx = 0;
  } */
 let nextIdx = (currentIdx + 1) % slides.length // 5;
 // 1 = (0 + 1) % 5; // 1
 // 2 = (1 + 1) % 5; // 2
 // 0 = (4 + 1) % 5; // 0
  slides[currentIdx].classList.remove('active');
  slides[nextIdx].classList.add('active');
  currentIdx = nextIdx; // 재할당
  console.log(currentIdx);
}, 2000);


/* 
setTimeout(할일, 시간); 시간이 다 되면 할일은 한번만 수행
setInterval(할일, 시간);
*/