// Optional JS for Search (example)
document.querySelector('.search-section button').addEventListener('click', () => {
  const query = document.querySelector('.search-section input').value.trim();
  if (query) {
    alert(`You searched for: ${query}`);
  } else {
    alert('Please enter something to search.');
  }
});
