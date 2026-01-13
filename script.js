const cardsContainer = document.getElementById('cards');
const buttons = document.querySelectorAll('.tf-btn');
let data = [];
let currentRange = 'weekly';

fetch('data.json')
  .then(r => r.json())
  .then(json => {
    data = json;
    renderCards();
    bindButtons();
  })
  .catch(e => console.error('Failed to load data.json', e));

function bindButtons(){
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRange = btn.dataset.range;
      renderCards();
    });
  });
}

function prevLabel(range){
  if(range === 'daily') return 'Yesterday';
  if(range === 'weekly') return 'Last Week';
  return 'Last Month';
}

function slugify(title){
  return title.toLowerCase().replace(/\s+/g,'-').replace(/[^\w-]/g,'');
}

function renderCards(){
  cardsContainer.innerHTML = '';
  data.forEach(item => {
    const cur = item.timeframes[currentRange].current;
    const prev = item.timeframes[currentRange].previous;
    const slug = slugify(item.title); // e.g., "self-care"
    const card = document.createElement('article');
    card.className = `card ${slug}`;
    card.innerHTML = `
      <div class="top">
        <div class="title">${item.title}</div>
        <div class="dots">•••</div>
      </div>
      <div class="hours">${cur}hr${cur !== 1 ? 's' : ''}</div>
      <div class="previous">${prevLabel(currentRange)} - ${prev}hr${prev !== 1 ? 's' : ''}</div>
    `;
    cardsContainer.appendChild(card);
  });
}