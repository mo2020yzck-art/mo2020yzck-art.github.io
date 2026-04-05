const hamburger=document.querySelector('.nav-hamburger'),navLinks=document.querySelector('.nav-links');
if(hamburger){hamburger.addEventListener('click',()=>{const e=hamburger.getAttribute('aria-expanded')==='true';hamburger.setAttribute('aria-expanded',!e);navLinks.classList.toggle('active')})}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('active');hamburger.setAttribute('aria-expanded','false')}));
window.addEventListener('scroll',()=>{const n=document.querySelector('nav');n.style.boxShadow=window.scrollY>50?'0 2px 20px rgba(0,0,0,0.3)':'none'});
const obs=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)'}})},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.skill-card,.project-card,.timeline-item,.blog-preview-card,.blog-list-item').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(20px)';el.style.transition='opacity 0.6s ease,transform 0.6s ease';obs.observe(el)});
