
const nav = document.querySelector('.navbar');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 40) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
});


const images = ['img/img1.jpg','img/img2.jpg','img/img3.jpg'];
let idx = 0;
const mainImg = document.getElementById('mainGalleryImg');
const thumbs = document.querySelectorAll('.thumb');

function showImage(i){
  idx = (i + images.length) % images.length;
  mainImg.src = images[idx];
}
document.getElementById('prevBtn').addEventListener('click', ()=> showImage(idx-1));
document.getElementById('nextBtn').addEventListener('click', ()=> showImage(idx+1));
thumbs.forEach(t => {
  t.addEventListener('click', (e)=>{
    showImage(parseInt(e.target.dataset.index));
  });
});

document.getElementById('scrollTopBtn').addEventListener('click', (e)=>{
  e.preventDefault();
  window.scrollTo({top:0, behavior:'smooth'});
});
