/* 
아이디명 요소 선택(단수, 아이디는 하나뿐이어야 함)
document.getElementById('아이디명');

태그명 요소 선택(복수, 복수이기 때문에 유사 배열)
document.getElementsByTagName('태그명'); // HTML Collection, 유사 배열

클래스명 요소 선택(복수)
document.getElementsByClassName('클래스명');

CSS 선택자 - 선택
document.querySelector('css 선택자'); // 하나만 선택, 단일요소
document.querySelectorAll('css 선택자'); // 여러 개 선택, 배열

요소의 스타일 변경
대상.style.css속성명 = 값
대상.style.color = 'blue';
*/
/* var list1 = document.getElementById('list1');
list1.style.color = 'blue'; */
/* document.getElementById('list1').style.color='blue';
document.getElementById('list1').style.backgroundColor='#ccc'; */
var list1 = document.getElementById('list1');
list1.style.color = 'blue';
list1.style.backgroundColor = '#ccc';

// document.getElementsByTagName('h1')[0].style.color = 'blue';
var title = document.getElementsByTagName('h1');
title[0].style.color = 'blue';
// console.log(title);

var titles = document.getElementsByTagName('h2');
for(var i = 0; i<titles.length; i++){
  titles[i].style.color = 'green';
}
console.log(titles);

var lists = document.getElementsByClassName('list');
for(var x = 0; x < lists.length; x++){
  lists[x].style.backgroundColor = 'green';
}
console.log(lists);

document.querySelector('#box > div > div').style.backgroundColor = 'green';

var paragraphs = document.querySelectorAll('article p');
for(var k = 0; k < paragraphs.length; k++){
  paragraphs[k].style.fontSize = '0.8em';
}
console.log(paragraphs); //NodeList - 유사배열


// document.querySelectorAll('div').style.backgroundColor = 'blue';
