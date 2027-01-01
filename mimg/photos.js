(function(){
[].forEach.call(document.querySelectorAll('.dgp[data-photo]'),function(box){
 var i=new Image();i.alt=box.dataset.alt||'';if(box.dataset.pos)i.style.objectPosition=box.dataset.pos;
 i.onload=function(){box.innerHTML='';box.appendChild(i);box.classList.add('has-photo')};i.src=box.dataset.photo;
});
})();
