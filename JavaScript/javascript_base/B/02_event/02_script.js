/* 
이벤트 적용
대상.addEventListener('이벤트종류', 할일);
할일 함수 function(){}

이벤트 종류
DOMContentLoaded 문서의 내용을 모두 읽은 후 
click
mouseover
mouseout
mouseenter
mouseleave
scroll
change - select 메뉴의 값이 변경, input
input - input 값이 입력 되면
keydown - 키보드를 입력하면

*/
/* document.addEventListener('DOMContentLoaded', function(){
  document.querySelector('h1').style.color = "blue";
}); */

document.querySelector('h1').style.color='blue';

var paragraph = document.querySelector('.container > p')
document.querySelector('#submit').addEventListener(
  'click', function(){
    paragraph.style.color='blue';
  }
)

var selectForm = document.getElementById('color');
var body = document.querySelector('body');
var selectedColor = document.querySelectorAll('option');
for(i = 0; i < 4; i++){
}
/* selectForm.addEventListener('change', function(){
  console.log(this.value);
  var selectedColor = this.value;
  body.style.backgroundColor = selectedColor;
}); */
selectForm.addEventListener('change', function(e){
  // e는 이벤트 일어난 그 요소 (객체)
  console.log(e.target.value);
  // var selectedColor = this.value;
  body.style.backgroundColor = e.target.value;
});

var username = document.querySelector('#username');

/* username.addEventListener('input', function(e){
  // 입력을 하자마자 값을 확인
  console.log(e.target.value);
}); */

username.addEventListener('change', function(e){
  // 입력을 완료하면
  console.log(e.target.value);
});

document.addEventListener('keydown', function(e){
  // console.log(e.key);
  if(e.key === 'ArrowLeft'){
    alert('왼쪽 화살키 입력');
  }
});