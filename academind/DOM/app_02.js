const section = document.querySelector('section');
const button = document.querySelector('button');
const list = document.querySelector('ul');
const newLi = document.createElement('li');

// section.className = 'red-bg';

button.addEventListener ('click', () => {
  // section.classList.toggle('visible');// irrelevant, visible does all the work
  section.classList.toggle('invisible');
});
