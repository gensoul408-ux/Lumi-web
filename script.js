const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const cardsGrid = document.getElementById('cardsGrid');

if (prevBtn && nextBtn && cardsGrid) {
  nextBtn.addEventListener('click', () => {
    const firstCard = cardsGrid.firstElementChild;
    if (firstCard) {
      cardsGrid.appendChild(firstCard);
    }
  });

  prevBtn.addEventListener('click', () => {
    const lastCard = cardsGrid.lastElementChild;
    if (lastCard) {
      cardsGrid.prepend(lastCard);
    }
  });
}

