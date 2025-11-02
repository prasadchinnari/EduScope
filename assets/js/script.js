
document.addEventListener('DOMContentLoaded', ()=>{
  // mobile nav toggle
  const mob = document.getElementById('mobile-toggle');
  mob && mob.addEventListener('click', ()=>{ const nav = document.querySelector('.nav'); if(nav) nav.style.display = nav.style.display==='flex'?'none':'flex'; });

  // Hero slideshow setup
  const slideshow = document.getElementById('hero-slideshow');
  const images = [
    'assets/images/hero1.jpg',
    'assets/images/hero2.jpg',
    'assets/images/hero3.jpg',
    'assets/images/hero4.jpg'
  ];
  // inject slides
  images.forEach((src,i)=>{
    const div = document.createElement('div');
    div.className = 'hero-slide';
    div.style.backgroundImage = `url('${src}')`;
    if(i===0) div.classList.add('visible');
    slideshow.appendChild(div);
  });
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  // start at random index
  let current = Math.floor(Math.random()*slides.length);
  slides.forEach((s,idx)=> s.classList.toggle('visible', idx===current));
  function nextSlide(){
    slides[current].classList.remove('visible');
    current = (current+1) % slides.length;
    slides[current].classList.add('visible');
  }
  // change every 5 seconds
  setInterval(nextSlide,5000);

  // Quiz logic - simple scoring
  function getQuizScore(){
    let total = 0;
    for(let i=1;i<=6;i++){
      const val = parseInt(document.getElementById('q'+i).value || 0,10);
      total += isNaN(val)?0:val;
    }
    return total;
  }

  function recommendStream(score){
    if(score>=9) return {stream:'Science (MPC)', careers:['Engineer','Data Scientist','Researcher']};
    if(score>=6) return {stream:'Commerce', careers:['Accountant','Business Analyst','Manager']};
    if(score>=3) return {stream:'Arts & Humanities', careers:['Content Writer','Designer','Social Work']};
    return {stream:'General / Explore Options', careers:['Counseling Recommended']};
  }

  document.getElementById('quiz-submit').addEventListener('click', ()=>{
    const score = getQuizScore();
    const rec = recommendStream(score);
    const result = document.getElementById('quiz-result');
    result.innerHTML = `<strong>Recommended Stream:</strong> ${rec.stream}<br/><strong>Top Careers:</strong> ${rec.careers.join(', ')}<br/><p class="small">Score: ${score} (out of 12)</p>`;
    result.scrollIntoView({behavior:'smooth'});
  });

  // College finder sample data
  const colleges = [
    {name:'National College of Engineering', stream:'science', city:'Hyderabad'},
    {name:'St. Marys Commerce College', stream:'commerce', city:'Vijayawada'},
    {name:'Arts & Humanities Institute', stream:'arts', city:'Visakhapatnam'},
    {name:'State Engineering College', stream:'science', city:'Kakinada'},
    {name:'City Business School', stream:'commerce', city:'Rajahmundry'}
  ];

  function renderColleges(filter){
    const container = document.getElementById('college-list');
    const list = colleges.filter(c=> filter==='all' ? true : c.stream===filter);
    if(list.length===0) container.innerHTML = '<p class="small">No colleges found for this stream.</p>';
    else container.innerHTML = list.map(c=>`<div class="college-item card"><h4>${c.name}</h4><p class="small">${c.city}</p><p class="small">Stream: ${c.stream}</p></div>`).join('');
  }

  document.getElementById('college-stream').addEventListener('change', (e)=>{
    renderColleges(e.target.value);
  });

  // initial render
  renderColleges('all');

  // smooth scroll for quiz button
  document.getElementById('start-quiz').addEventListener('click', ()=>{
    document.getElementById('quiz').scrollIntoView({behavior:'smooth'});
  });
});
