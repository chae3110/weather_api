/* 
attribute 함수

속성의 값을 반환
대상.getAttribute('속성명')
let C = A.getAttribute('B')

사용자 속성의 값을 반환
data-id
let c = a.dataset.id
a의 data-id 속성의 값을 변수 c에 할당

속성의 값을 변경
A.setAttribute('B', 'C');
A의 B 속성의 값을 C로 변경
*/
// 큰 이미지 미리 다운로드

let images = document.querySelectorAll('.gallery img');
let lightboxImage = document.querySelector('#lightbox-image');
let lightboxOverlay = document.querySelector('#lightbox-overlay');

/* 
이미지 요소 생성
new Image(); // 빈 이미지 요소 생성 <img src="">
대상.src = 주소
*/

images.forEach((img)=>{
  // 큰 이미지 미리 생성
  let preLoadImg = new Image();
  preLoadImg.src = img.dataset.lightbox;
  
  img.addEventListener('click', (e)=>{
    e.preventDefault();
    // let targetImg = e.target.getAttribute('data-lightbox');
    let targetImg = e.target.dataset.lightbox;
    console.log(targetImg);
    lightboxImage.setAttribute('src', targetImg);
    lightboxOverlay.classList.add('visible');
  });
});

lightboxOverlay.addEventListener('click', ()=>{
  lightboxOverlay.classList.remove('visible');
});