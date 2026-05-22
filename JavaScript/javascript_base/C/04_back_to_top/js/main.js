let goTop = document.querySelector('#go-top');

/* 
스크롤량 확인하기
window.pageYOffset // deplicated 사장된, 폐기된
window.scrollY // 표준

스크롤양 지정
window.scrollTo(x, y)
window.scrollTo(0, 0) // 임의의 숫자
window.scrollBy(0, -50) // 임의의 숫자
*/

window.addEventListener('scroll', () => {
  let scrollAmt = window.scrollY;
  console.log(scrollAmt);
  if(scrollAmt > 300){
    goTop.classList.add('active');
  }else{
    goTop.classList.remove('active');
  }
});

goTop.addEventListener('click', (e)=>{
  e.preventDefault();
  // window.scrollTo(0, 0);
  // behavior: 'instant'(기본값) -> smooth
  window.scrollTo({left:0, top:0, behavior:'smooth'});
  console.log(goTop);
});