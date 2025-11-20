/**
 * Vulnerabilities Page Interactive Features
 * Search and filter functionality
 */

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('vuln-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const vulnCards = document.querySelectorAll('.vulnerability-card');
  
  let currentFilter = 'all';
  
  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      filterVulnerabilities(searchTerm, currentFilter);
    });
  }
  
  // Filter functionality
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      // Get filter value
      currentFilter = this.getAttribute('data-filter');
      const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
      
      filterVulnerabilities(searchTerm, currentFilter);
    });
  });
  
  function filterVulnerabilities(searchTerm, filter) {
    let visibleCount = 0;
    
    vulnCards.forEach(card => {
      const name = card.getAttribute('data-name').toLowerCase();
      const risk = card.getAttribute('data-risk');
      
      // Check if card matches search term
      const matchesSearch = name.includes(searchTerm);
      
      // Check if card matches filter
      const matchesFilter = filter === 'all' || risk === filter;
      
      // Show or hide card
      if (matchesSearch && matchesFilter) {
        card.style.display = 'flex';
        visibleCount++;
        // Re-trigger animation
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, visibleCount * 50);
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
      }
    });
    
    // Show "no results" message if needed
    showNoResultsMessage(visibleCount);
  }
  
  function showNoResultsMessage(count) {
    // Remove existing message
    const existingMessage = document.querySelector('.no-results-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Add message if no results
    if (count === 0) {
      const vulnList = document.querySelector('.vulnerabilities-list');
      const message = document.createElement('div');
      message.className = 'no-results-message';
      message.innerHTML = `
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No vulnerabilities found</h3>
        <p>Try adjusting your search or filter criteria</p>
      `;
      vulnList.appendChild(message);
    }
  }
  
  // Add hover effect to vulnerability cards
  vulnCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});
