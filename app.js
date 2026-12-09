(function(){
var r=document.documentElement,tb=document.getElementById('themeBtn'),mb=document.getElementById('menuBtn'),menu=document.getElementById('menu');
function cur(){var t=r.getAttribute('data-theme');if(t)return t;return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
tb.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}});
function setMenu(o){menu.hidden=!o;mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
mb.addEventListener('click',function(e){e.stopPropagation();setMenu(menu.hidden)});
document.addEventListener('click',function(e){if(!menu.hidden&&!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}});
})();
