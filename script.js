//adds your search functionality with filters and mock results.
document.addEventListener('DOMContentLoaded', () => {
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const resultsContainer = document.getElementById('results-container');

  const BASE_URL = "https://MindRaaga.com";

  // Mock data 
    const mockData = [
    { id: 1, title: "AI-Generated Ragas", content: "Experiment blending classical raagas with neural synthesis.", category: "ai",    date: "2025-10-25", exactMatch: false }, 
    { id: 2, title: "Voice Modulation Tutorial", content: "Learn how to tune your singing voice using AI-based feedback.", category: "music", date: "2025-09-10", exactMatch: false }, 
    { id: 3, title: "The Future of Human + AI Creativity", content: "A blog on how technology can enhance expression.", category: "blog", date: "2025-10-05", exactMatch: false }, 
    { id: 4, title: "Raaga Classifier Model", content: "Building a TensorFlow model that detects raagas from audio clips.", category: "ai",    date: "2025-11-01", exactMatch: true  }, 
    { id: 5, title: "Stage Performance Prep", content: "Tips to balance stage anxiety and vocal control.", category: "music", date: "2025-08-15", exactMatch: false } 
  ];

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    const category = document.getElementById('category').value;
    const dateRange = document.getElementById('date-range').value;
    const exactMatch = document.getElementById('exact-match').checked;

    const results = searchData(query, category, dateRange, exactMatch);
    displayResults(results);
  });

  function searchData(query, category, dateRange, exactMatch) {
    return mockData.filter(item => {
      const matchesQuery = query === "" ? true : (exactMatch
        ? (item.title.toLowerCase() === query) // exact title match
        : (item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query))); // partial match

      const matchesCategory = category === '' || item.category === category; // filter by category
      const matchesDate = checkDateRange(item.date, dateRange);
      const matchesExactMatch = !exactMatch || item.exactMatch;

      return matchesQuery && matchesCategory && matchesDate && matchesExactMatch;
    });
  }

  function checkDateRange(itemDate, dateRange) {
    if (dateRange === '') return true;

    const now = new Date();
    const itemTime = new Date(itemDate).getTime();

    switch (dateRange) {
      case 'day':
        return itemTime > now.getTime() - 24 * 60 * 60 * 1000;      // past 24h
      case 'week':
        return itemTime > now.getTime() - 7  * 24 * 60 * 60 * 1000; // past week
      case 'month':
        return itemTime > now.getTime() - 30 * 24 * 60 * 60 * 1000; // past month
      default:
        return true;
    }
  }

  function displayResults(results) {
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
      resultsContainer.innerHTML = '<p class="no-results">No results found.</p>';
      return;
    }

    const resultList = document.createElement('ul');
    results.forEach(item => {
      const listItem = document.createElement('li');
      listItem.innerHTML = `
        <a href="https://MindRaaga.com/${item.id}" class="result-link">
          <h3>${item.title}</h3>
          <p>${item.content}</p>
          <small>Category: ${item.category} | Date: ${item.date}</small>
          <span class="url">https://MindRaaga.com/${item.id}</span>
        </a>
      `;
      resultList.appendChild(listItem);
    });

    resultsContainer.appendChild(resultList);
  }
});
