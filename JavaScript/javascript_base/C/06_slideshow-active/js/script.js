// 변수 지정
const slideWrapper = document.querySelector('.slide-wrapper');
const slideContainer = slideWrapper.querySelector('.slide-container');
const slides = slideContainer.querySelectorAll('li');
let currentIdx = 0;
const prevBtn = slideWrapper.querySelector('#prev');
const nextBtn = slideWrapper.querySelector('#next');
const slideCount = slides.length;

// 슬라이드가 있으면 가로로 배열하기
/* if(slides.length > 1){
  // 슬라이드 0번째 left 0
  slides[0].style.left = 0;
  // 슬라이드 1번째 left 100%
  slides[1].style.left = '100%';
  // 슬라이드 2번째 left 200%
  slides[2].style.left = '200%';
  // 슬라이드 3번째 left 300%
  slides[3].style.left = '300%';
  // 슬라이드 4번째 left 400%
  slides[4].style.left = '400%';
} */
if(slides.length > 1){
  /* for(let i = 0; i < slides.length; i++){
    slides[i].style.left = `${i * 100}%`; 
  } */
  slides.forEach((item, idx)=>{
    item.style.left = `${idx * 100}%`;
  });
}
// 슬라이드 이동 함수(이동, 페이저 업데이트, 슬라이드 활성화)
function moveSlide(num){
  slideContainer.style.left = `${num * -100}%`;
  currentIdx = num;
  updateNav();
}
// moveSlide(1);
// 좌우 버튼 클릭으로 슬라이드 이동시키기
nextBtn.addEventListener('click', ()=>{
  // let nextIdx = (currentIdx + 1) % 5;
  let nextIdx = currentIdx + 1;
  moveSlide(nextIdx);
})
prevBtn.addEventListener('click', ()=>{
  let nextIdx = currentIdx - 1;
  moveSlide(nextIdx);
});

function updateNav(){
  if(currentIdx === slideCount - 1){
    nextBtn.classList.add('disabled');
  }else{
    nextBtn.classList.remove('disabled');
  }
  if(currentIdx === 0){
    prevBtn.classList.add('disabled');
  }else{
    prevBtn.classList.remove('disabled');
  }
  slides.forEach((slide)=>{
    slide.classList.remove('active');
  });
  slides[currentIdx].classList.add('active');
}
updateNav();