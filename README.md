# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Screenshot

![](./screenshot-desktop.png)

![](./screenshot-mobile.png)

### Links

- Solution URL: [https://github.com/hrong1/Time-tracking-dashboard](https://github.com/hrong1/Time-tracking-dashboard)
- Live Site URL: [https://hrong1.github.io/Time-tracking-dashboard/](https://hrong1.github.io/Time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

Learn more about how to building `HTML` using `JavaScript`.

```js
function loadCard(data) {
    data.forEach(cardData => {
        const cardElement = document.createElement('div');
        const cardName = cardData.title.replace(/\s+/g, '-').toLowerCase();
        cardElement.classList.add('card', cardName);
        cardElement.id = cardName;
        
        // The image area
        const imagePath = `../images/icon-${cardName}.svg`;
        const imgElement = document.createElement('img');
        imgElement.src = imagePath;
        imgElement.alt = `Icon for ${cardName}`;
        imgElement.className = 'card-icon';
        
        //The text area
        const cardText = document.createElement('div');
        cardText.className = 'card-text';

        // card title
        const cardtitle = document.createElement('h1');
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
```
