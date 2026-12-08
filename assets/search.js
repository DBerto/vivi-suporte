'use strict';

const search = document.querySelector('#search');
const input = document.querySelector('#query');
const clear = document.querySelector('#clear');
const status = document.querySelector('#status');
const index = document.querySelector('.index');

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

const topics = Array.from(document.querySelectorAll('.topic'), (section) => {
  const title = section.querySelector('h3').textContent;
  const questions = Array.from(section.querySelectorAll('details'), (details) => ({
    details,
    text: normalize(title + ' ' + details.textContent),
  }));
  return { section, questions };
});

function filterQuestions() {
  const query = normalize(input.value.trim());
  const words = query.split(/\s+/);
  let count = 0;
  for (const { section, questions } of topics) {
    let matches = 0;
    for (const { details, text } of questions) {
      const match = words.every((word) => text.includes(word));
      details.hidden = !match;
      if (match) matches++;
    }
    section.hidden = matches === 0;
    count += matches;
  }

  document.body.classList.toggle('searching', Boolean(query));
  clear.hidden = input.value.length === 0;
  let message = '';
  if (query) {
    if (count === 0) message = status.dataset.none;
    else if (count === 1) message = status.dataset.one;
    else message = status.dataset.many.replace('{n}', String(count));
  }
  status.textContent = message;
}

function resetSearch() {
  input.value = '';
  filterQuestions();
}

input.addEventListener('input', filterQuestions);
clear.addEventListener('click', () => {
  resetSearch();
  input.focus();
});

// Navegar pelo índice volta a mostrar o tópico completo antes do salto para a âncora.
index.addEventListener('click', (event) => {
  if (event.target.closest('a') && input.value) resetSearch();
});
window.addEventListener('pageshow', filterQuestions);
search.hidden = false;
filterQuestions();
