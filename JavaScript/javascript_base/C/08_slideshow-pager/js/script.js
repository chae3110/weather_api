// 변수 지정
const slideWrapper = document.querySelector('.slide-wrapper');
const slideContainer = slideWrapper.querySelector('.slide-container');
const slides = slideContainer.querySelectorAll('li');
let currentIdx = 0;
const prevBtn = slideWrapper.querySelector('#prev');
const nextBtn = slideWrapper.querySelector('#next');
const slideCount = slides.length;
const pager = slideWrapper.querySelector('.pager');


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
    pager.innerHTML += `<a href="#"> ${idx} </a>`;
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
  let nextIdx = (currentIdx + 1) % slideCount;
  // let nextIdx = currentIdx + 1;
  moveSlide(nextIdx);
})
prevBtn.addEventListener('click', ()=>{
  let nextIdx = (currentIdx - 1 + slideCount) % slideCount;
  moveSlide(nextIdx);
});

const pagerBtns = pager.querySelectorAll('a');
function updateNav(){
  slides.forEach((slide)=>{
    slide.classList.remove('active');
  });
  slides[currentIdx].classList.add('active');
  pagerBtns.forEach((btn)=>{
    btn.classList.remove('active');
  });
  pagerBtns[currentIdx].classList.add('active');
}
updateNav();

/* slides.forEach((i)=>{
  pager.innerHTML += `<a href=""> ${i} </a>`;
}); */

/* 
값을 반환
let c = a.innerText
let c = a.innerHTML

값 변경
a.innerText = B // A 글씨를  b로 교체
a.innerHTML = B // A 글씨를  b태그로 교체
*/

// document.querySelector('h1').innerText = '슬라이드 쇼';
/* document.querySelector('h1').innerHTML = '<a href="">test</a>';
console.log(document.querySelector('h1').innerHTML); */

pagerBtns.forEach((btn, idx)=>{
  btn.addEventListener('click', ()=>{
    moveSlide(idx);
  });
});
console.log(pagerBtns);