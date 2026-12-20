(() => {
  const SITE_URL = 'https://itizawa.github.io/era-converter/';

  // 直近の元号（常に表示）
  const RECENT_ERAS = [
    { age: '令和', years: 2019, name: '今上天皇', reason: '明仁から皇太子徳仁親王への譲位による' },
    { age: '平成', years: 1989, name: '明仁上皇', reason: '皇太子明仁親王の即位による' },
    { age: '昭和', years: 1926, name: '昭和天皇', reason: '昭和天皇践祚による' },
    { age: '大正', years: 1912, name: '大正天皇', reason: '大正天皇践祚による' },
    { age: '明治', years: 1868, name: '明治天皇', reason: '明治天皇践祚による' },
  ];

  const input = document.getElementById('birth-year');
  const recentCards = document.getElementById('recent-cards');
  const randomCards = document.getElementById('random-cards');
  const moreButton = document.getElementById('more-button');
  const template = document.getElementById('card-template');

  let randomEras = [];

  // 元年を考慮して 1 足す
  const calculateYear = (birthYear, startYear) => birthYear - startYear + 1;

  const createCard = (era, birthYear) => {
    const years = Number.isNaN(birthYear) ? '?' : calculateYear(birthYear, era.years);
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector('.card-era').textContent = era.age;
    card.querySelector('.card-years').textContent = years;
    card.querySelector('.card-name').textContent = era.name;
    card.querySelector('.card-reason').textContent = `改元理由：${era.reason}`;

    const params = new URLSearchParams({
      text: `私は ${era.age}${years}年 生まれです ${SITE_URL}`,
      hashtags: '元号コンバーター',
    });
    card.querySelector('.button-tweet').href = `https://twitter.com/intent/tweet?${params}`;
    return card;
  };

  const render = () => {
    const birthYear = parseInt(input.value, 10);
    recentCards.replaceChildren(...RECENT_ERAS.map((era) => createCard(era, birthYear)));
    randomCards.replaceChildren(...randomEras.map((era) => createCard(era, birthYear)));
  };

  moreButton.addEventListener('click', () => {
    randomEras = Array.from({ length: 5 }, () => ERAS[Math.floor(Math.random() * ERAS.length)]).sort((a, b) => b.years - a.years);
    moreButton.textContent = '更新';
    render();
  });

  input.addEventListener('input', render);

  render();
})();
