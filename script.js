const form = document.getElementById('entryForm');
const entriesContainer = document.getElementById('entries');

const getSavedEntries = () => {
  try {
    return JSON.parse(localStorage.getItem('babyGrowthEntries') || '[]');
  } catch (error) {
    return [];
  }
};

const saveEntries = (entries) => {
  localStorage.setItem('babyGrowthEntries', JSON.stringify(entries));
};

const formatDate = (value) => {
  const date = new Date(value);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const createEntryHTML = ({ name, date, note, photo }) => {
  const wrapper = document.createElement('article');
  wrapper.className = 'entry-card';

  wrapper.innerHTML = `
    <h3>${name} 的成长记录</h3>
    <time datetime="${date}">${formatDate(date)}</time>
    <p>${note}</p>
    ${photo ? `<img class="entry-image" src="${photo}" alt="${name} 的照片" />` : ''}
  `;

  return wrapper;
};

const renderEntries = () => {
  const entries = getSavedEntries();
  entriesContainer.innerHTML = '';

  if (entries.length === 0) {
    entriesContainer.innerHTML = '<p>目前还没有成长记录，赶快添加第一条吧！</p>';
    return;
  }

  entries
    .slice()
    .reverse()
    .forEach((entry) => {
      entriesContainer.appendChild(createEntryHTML(entry));
    });
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const entry = {
    name: document.getElementById('name').value.trim(),
    date: document.getElementById('date').value,
    note: document.getElementById('note').value.trim(),
    photo: document.getElementById('photo').value.trim(),
  };

  if (!entry.name || !entry.date || !entry.note) {
    return;
  }

  const entries = getSavedEntries();
  entries.push(entry);
  saveEntries(entries);
  renderEntries();
  form.reset();
});

window.addEventListener('DOMContentLoaded', renderEntries);
