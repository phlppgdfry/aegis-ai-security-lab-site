'use strict';
const slides=[...document.querySelectorAll('.slide')];let current=0;
function show(index){current=Math.max(0,Math.min(slides.length-1,index));slides[current].scrollIntoView();slides[current].focus({preventScroll:true});document.querySelector('#slide-status').textContent=`Slide ${current+1} van ${slides.length}`;document.querySelector('#previous').disabled=current===0;document.querySelector('#next').disabled=current===slides.length-1;}
document.querySelector('#previous').addEventListener('click',()=>show(current-1));
document.querySelector('#next').addEventListener('click',()=>show(current+1));
document.addEventListener('keydown',event=>{if(event.altKey||event.ctrlKey||event.metaKey||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}if(event.key==='Home'){event.preventDefault();show(0);}if(event.key==='End'){event.preventDefault();show(slides.length-1);}});
document.querySelector('#previous').disabled=true;

document.querySelector('#next').disabled=slides.length<=1;
