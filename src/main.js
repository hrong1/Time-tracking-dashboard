const container = document.getElementById('card-container');
const switchContainer = document.getElementById('timeframes-switch');

async function loadData() {
  try {
    const response = await fetch('./data.json');
    if (!response.ok) {
      throw new Error(`HTTP error, status: ${response.status}`);
    }
    const data = await response.json();
    loadCard(data);
    
    // initial set up
    const initialCheckedInput = switchContainer.querySelector('input:checked');
    const initialTimeframe = initialCheckedInput.value;
    updateAllCards(initialTimeframe, data);

    // add listener
    switchContainer.addEventListener('change', (event) => {
      const selectedTimeframe = event.target.value;
      updateAllCards(selectedTimeframe, data);
    });
  } catch (error) {
    console.error('Get data error:', error);
  }
}


function loadCard(data) {
    data.forEach(cardData => {
        const cardElement = document.createElement('div');
        const cardName = cardData.title.replace(/\s+/g, '-').toLowerCase();
        cardElement.classList.add('card', cardName);
        cardElement.id = cardName;
        
        // The image area
        const imagePath = `./Time-tracking-dashboard/images/icon-${cardName}.svg`;
        const imgElement = document.createElement('img');
        imgElement.src = imagePath;
        imgElement.alt = `Icon for ${cardName}`;
        imgElement.className = 'card-icon';
        
        //The text area
        const cardText = document.createElement('div');
        cardText.className = 'card-text';

        // card title
        const cardtitle = document.createElement('h2');
        cardtitle.textContent = cardData.title;
        cardtitle.className = 'card-title';

        // the ellipsis for card
        const ellipsisElement = document.createElement('div');
        ellipsisElement.className = 'card-ellipsis';
        ellipsisElement.innerHTML = `<svg width="21" height="5" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" fill="#BBC0FF" fill-rule="evenodd"/></svg>`

        const header = document.createElement('div');
        header.className = 'header';
        header.append(cardtitle, ellipsisElement);

        // card info zone - currentTime
        const currentTime = document.createElement('p');
        currentTime.className = 'current-time';
        currentTime.textContent = `N/A hr`

        // card info zone - previousTime
        const previousTime = document.createElement('p');
        previousTime.className = 'previous-time';
        previousTime.textContent = `N/A hr`

        // card info class
        const cardInfo = document.createElement('div');
        cardInfo.className = 'card-info';
        cardInfo.append(currentTime, previousTime)

        cardText.append(header, cardInfo);
        cardElement.append(imgElement, cardText);
        container.appendChild(cardElement);
    });
}

function updateAllCards(timeframe, data) {
    const allCards = container.querySelectorAll('.card');
    allCards.forEach(cardElement => {
        const cardTitle = cardElement.querySelector('.card-title').textContent;
        const currentTimeElement = cardElement.querySelector('.current-time');
        const previousTimeElement = cardElement.querySelector('.previous-time');
        const result = data.find(item => item.title === cardTitle);
        switch (timeframe) {
          case 'daily':
            currentTimeElement.textContent = `${result.timeframes.daily.current}hrs`;
            previousTimeElement.textContent = `Yesterday - ${result.timeframes.daily.previous}hrs`
            break;
          case 'weekly':
            currentTimeElement.textContent = `${result.timeframes.weekly.current}hrs`;
            previousTimeElement.textContent = `Last Week - ${result.timeframes.weekly.previous}hrs`
            break;
          case 'monthly':
            currentTimeElement.textContent = `${result.timeframes.monthly.current}hrs`;
            previousTimeElement.textContent = `Last Month - ${result.timeframes.monthly.previous}hrs`
            break;
          default:
            console.error('No data found');
            break;
        }
    });
}


loadData();

