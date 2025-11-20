/**
 * ========================================
 * ULTIMATE LABS JAVASCRIPT - PREMIUM VERSION
 * ========================================
 * Advanced interactive cybersecurity training labs
 * with stunning animations and professional features
 */

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeLabs();
  animateHeroStats();
  initializeParticles();
});

// ========================================
// INITIALIZATION
// ========================================

function initializeLabs() {
  // Setup lab navigation
  const navButtons = document.querySelectorAll('.labs-nav-btn');
  navButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const labId = this.getAttribute('data-lab');
      switchLab(labId);
    });
  });

  // Setup filter buttons
  const filterButtons = document.querySelectorAll('.labs-filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      filterPayloads(this, filter);
    });
  });

  // Add typing effect to terminal prompts
  animateTerminalCursor();
}

// ========================================
// LAB SWITCHING
// ========================================

function switchLab(labId) {
  // Update navigation buttons
  document.querySelectorAll('.labs-nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lab') === labId) {
      btn.classList.add('active');
    }
  });

  // Switch lab panels with animation
  document.querySelectorAll('.labs-panel').forEach(panel => {
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      panel.classList.remove('active');
      
      if (panel.id === `lab-${labId}`) {
        panel.classList.add('active');
        setTimeout(() => {
          panel.style.opacity = '1';
          panel.style.transform = 'translateY(0)';
        }, 50);
      }
    }, 300);
  });

  // Show toast notification
  showToast(`Switched to ${getLabName(labId)} Lab`, 'info');
}

function getLabName(labId) {
  const names = {
    'sql': 'SQL Injection',
    'xss': 'Cross-Site Scripting',
    'session': 'Session Hijacking'
  };
  return names[labId] || labId;
}

// ========================================
// PAYLOAD EXECUTION
// ========================================

function executePayload(labType) {
  const inputId = `${labType}-input`;
  const outputId = `${labType}-output`;
  const input = document.getElementById(inputId);
  const output = document.getElementById(outputId);
  
  if (!input || !output) return;
  
  const payload = input.value.trim();
  
  if (!payload) {
    showToast('Please enter a payload', 'warning');
    input.focus();
    return;
  }

  // Show loading animation
  showLoadingAnimation(output);

  // Execute after delay for realistic effect
  setTimeout(() => {
    if (labType === 'sql') {
      analyzeSQLPayload(payload, output);
    } else if (labType === 'xss') {
      analyzeXSSPayload(payload, output);
    } else if (labType === 'session') {
      analyzeSessionToken(payload, output);
    }
  }, 1200);
}

// ========================================
// SQL INJECTION ANALYSIS
// ========================================

function analyzeSQLPayload(payload, output) {
  let analysis = {
    severity: 'info',
    title: 'Query Executed',
    icon: 'fa-magnifying-glass',
    description: 'No obvious SQL injection pattern detected',
    impact: 'Standard query execution',
    mitigation: []
  };

  // Detect attack patterns
  if (payload.includes("' OR '1'='1") || payload.includes("' OR 1=1") || 
      payload.includes("admin'--") || payload.includes("admin' --")) {
    analysis = {
      severity: 'critical',
      title: 'Authentication Bypass Detected',
      icon: 'fa-skull-crossbones',
      description: 'This payload manipulates the SQL query logic to make the WHERE clause always evaluate to TRUE, completely bypassing authentication mechanisms.',
      impact: 'Complete authentication bypass. Attacker gains unauthorized access to any account, including administrator accounts, without knowing valid credentials.',
      technique: 'Boolean-based SQL Injection',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Use parameterized queries (prepared statements)',
        'Implement input validation and sanitization',
        'Apply principle of least privilege for database accounts',
        'Enable SQL injection detection in WAF',
        'Implement multi-factor authentication'
      ]
    };
  } else if (payload.includes('UNION SELECT') || payload.includes('UNION ALL SELECT')) {
    analysis = {
      severity: 'critical',
      title: 'Data Extraction Attack Detected',
      icon: 'fa-database',
      description: 'UNION-based SQL injection combines results from multiple SELECT statements to extract data from other database tables.',
      impact: 'Sensitive data exposure including usernames, passwords, emails, credit card numbers, and other confidential information from the database.',
      technique: 'UNION-based SQL Injection',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Use parameterized queries exclusively',
        'Implement strict input validation',
        'Encrypt sensitive data at rest',
        'Monitor database queries for anomalies',
        'Limit database user permissions'
      ]
    };
  } else if (payload.includes('DROP TABLE') || payload.includes('DELETE FROM') || payload.includes('TRUNCATE')) {
    analysis = {
      severity: 'critical',
      title: 'Destructive Query Detected',
      icon: 'fa-bomb',
      description: 'This payload attempts to execute destructive database operations that could delete entire tables or wipe all records.',
      impact: '⚠️ CATASTROPHIC: Complete data loss! This attack could permanently destroy database structure and all records, requiring full restoration from backups.',
      technique: 'Destructive SQL Injection',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Use parameterized queries (MANDATORY)',
        'Restrict database user permissions (no DROP/DELETE)',
        'Implement database activity monitoring',
        'Maintain regular encrypted backups',
        'Enable database audit logging'
      ]
    };
  } else if (payload.includes('SLEEP') || payload.includes('BENCHMARK') || payload.includes('WAITFOR')) {
    analysis = {
      severity: 'high',
      title: 'Time-Based Blind SQL Injection',
      icon: 'fa-clock',
      description: 'Time-based blind SQL injection uses database delay functions to infer information through response time measurements.',
      impact: 'Information disclosure through timing attacks. Attacker can extract data bit by bit by measuring response times, even when error messages are suppressed.',
      technique: 'Time-based Blind SQL Injection',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Use parameterized queries',
        'Implement query timeout limits',
        'Monitor for unusual query execution times',
        'Disable or restrict time-delay functions',
        'Implement rate limiting'
      ]
    };
  } else if (payload.includes('--') || payload.includes('#') || payload.includes('/*')) {
    analysis = {
      severity: 'high',
      title: 'Comment Injection Detected',
      icon: 'fa-comment-slash',
      description: 'SQL comment characters (-- or # or /* */) are used to ignore the remainder of the query, effectively commenting out security checks.',
      impact: 'Password verification bypass. The password check is commented out, allowing login with only a valid username.',
      technique: 'Comment-based SQL Injection',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Sanitize user input by removing/escaping special characters',
        'Use prepared statements',
        'Implement input validation whitelist',
        'Log and alert on suspicious patterns',
        'Implement account lockout policies'
      ]
    };
  }

  renderAnalysisResult(output, analysis, payload, 'sql');
}

// ========================================
// XSS ANALYSIS
// ========================================

function analyzeXSSPayload(payload, output) {
  let analysis = {
    severity: 'info',
    title: 'Input Processed',
    icon: 'fa-magnifying-glass',
    description: 'No obvious XSS pattern detected',
    impact: 'Standard input processing',
    mitigation: []
  };

  // Detect XSS patterns
  if (payload.includes('<script>') || payload.includes('</script>')) {
    analysis = {
      severity: 'critical',
      title: 'Script Tag Injection Detected',
      icon: 'fa-code',
      description: 'Direct &lt;script&gt; tag injection is the most common and dangerous XSS attack vector, allowing arbitrary JavaScript execution.',
      impact: 'Full JavaScript execution in victim\'s browser context. Attacker can steal cookies, session tokens, redirect users, modify page content, or perform actions on behalf of the victim.',
      technique: 'Reflected/Stored XSS',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Implement Content Security Policy (CSP) headers',
        'Sanitize all user input before rendering',
        'Use HTML encoding for output',
        'Enable XSS protection headers',
        'Use framework-provided sanitization'
      ]
    };
  } else if (payload.includes('onerror=') || payload.includes('onload=') || 
             payload.includes('onclick=') || payload.includes('onfocus=')) {
    analysis = {
      severity: 'high',
      title: 'Event Handler Injection Detected',
      icon: 'fa-bolt',
      description: 'Event handler attributes (onerror, onload, onclick, onfocus) can execute JavaScript without &lt;script&gt; tags, bypassing basic filters.',
      impact: 'JavaScript execution through HTML attributes. This technique bypasses basic XSS filters that only block &lt;script&gt; tags.',
      technique: 'DOM-based XSS',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Strip all event handler attributes from user input',
        'Use CSP to restrict inline event handlers',
        'Implement proper output encoding',
        'Use framework-provided sanitization',
        'Validate input against whitelist'
      ]
    };
  } else if (payload.includes('javascript:') || payload.includes('data:text/html')) {
    analysis = {
      severity: 'high',
      title: 'Protocol Handler Injection Detected',
      icon: 'fa-link',
      description: 'javascript: and data: protocols can execute code when used in href or src attributes, bypassing URL validation.',
      impact: 'Code execution through URL protocols. Often used to bypass URL validation that only checks for http/https.',
      technique: 'Protocol-based XSS',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Whitelist allowed URL protocols (http, https only)',
        'Validate and sanitize all URLs',
        'Use CSP to restrict allowed protocols',
        'Implement URL parsing and validation',
        'Use rel="noopener noreferrer" for external links'
      ]
    };
  } else if (payload.includes('<iframe') || payload.includes('<embed') || payload.includes('<object')) {
    analysis = {
      severity: 'medium',
      title: 'Frame Injection Detected',
      icon: 'fa-window-restore',
      description: 'iframe, embed, and object tags can load external malicious content or enable clickjacking attacks.',
      impact: 'Content injection and clickjacking. Can load phishing pages or malicious scripts from external sources.',
      technique: 'Frame-based XSS',
      owasp: 'A03:2021 – Injection',
      mitigation: [
        'Implement X-Frame-Options header',
        'Use CSP frame-ancestors directive',
        'Sanitize HTML input to remove frame tags',
        'Validate and whitelist allowed sources',
        'Implement frame-busting scripts'
      ]
    };
  }

  renderAnalysisResult(output, analysis, payload, 'xss');
}

// ========================================
// SESSION TOKEN ANALYSIS
// ========================================

function analyzeSessionToken(token, output) {
  const length = token.length;
  const hasNumbers = /\d/.test(token);
  const hasLowercase = /[a-z]/.test(token);
  const hasUppercase = /[A-Z]/.test(token);
  const hasSpecialChars = /[^a-zA-Z0-9]/.test(token);
  const isSequential = /123|abc|xyz|012|789/i.test(token);
  const isCommon = /admin|user|session|token|test|demo|password/i.test(token);
  
  let strength = 0;
  let issues = [];
  let recommendations = [];
  
  // Calculate strength score
  if (length >= 32) {
    strength += 30;
  } else if (length >= 16) {
    strength += 20;
    issues.push('Token length is below recommended 32 characters');
  } else if (length >= 8) {
    strength += 10;
    issues.push('Token is too short (recommended: 32+ characters)');
  } else {
    issues.push('Token is critically short (recommended: 32+ characters)');
  }
  
  if (hasNumbers) {
    strength += 15;
  } else {
    issues.push('No numeric characters found');
  }
  
  if (hasLowercase) {
    strength += 10;
  } else {
    issues.push('No lowercase letters found');
  }
  
  if (hasUppercase) {
    strength += 10;
  } else {
    issues.push('No uppercase letters found');
  }
  
  if (hasSpecialChars) {
    strength += 20;
  } else {
    issues.push('No special characters found');
  }
  
  if (!isSequential) {
    strength += 10;
  } else {
    issues.push('Contains sequential patterns (123, abc, etc.)');
  }
  
  if (!isCommon) {
    strength += 5;
  } else {
    issues.push('Contains common words (admin, user, session, etc.)');
  }
  
  // Determine strength level
  let strengthLevel, strengthClass, strengthColor;
  if (strength >= 80) {
    strengthLevel = 'STRONG';
    strengthClass = 'strength-strong';
    strengthColor = '#10b981';
  } else if (strength >= 50) {
    strengthLevel = 'MODERATE';
    strengthClass = 'strength-moderate';
    strengthColor = '#f59e0b';
  } else {
    strengthLevel = 'WEAK';
    strengthClass = 'strength-weak';
    strengthColor = '#ef4444';
  }
  
  // Generate recommendations
  recommendations = [
    'Use cryptographically secure random token generation (e.g., UUID v4, crypto.randomBytes)',
    'Minimum token length should be 32 characters for adequate entropy',
    'Include mix of uppercase, lowercase, numbers, and special characters',
    'Implement automatic token expiration (15-30 minutes for sensitive operations)',
    'Use HttpOnly and Secure flags for session cookies',
    'Implement SameSite cookie attribute to prevent CSRF attacks',
    'Rotate tokens after privilege elevation or sensitive operations',
    'Monitor and log all session activities for security auditing'
  ];
  
  renderSessionAnalysis(output, {
    token,
    strength,
    strengthLevel,
    strengthClass,
    strengthColor,
    length,
    hasNumbers,
    hasLowercase,
    hasUppercase,
    hasSpecialChars,
    isSequential: !isSequential,
    isCommon: !isCommon,
    issues,
    recommendations
  });
}

// ========================================
// RENDERING FUNCTIONS
// ========================================

function renderAnalysisResult(output, analysis, payload, labType) {
  const severityColors = {
    critical: '#ef4444',
    high: '#f59e0b',
    medium: '#3b82f6',
    info: '#10b981'
  };

  const severityIcons = {
    critical: 'fa-skull-crossbones',
    high: 'fa-exclamation-circle',
    medium: 'fa-info-circle',
    info: 'fa-check-circle'
  };

  const html = `
    <div class="labs-result-container" style="animation: slideInUp 0.5s ease;">
      <div class="labs-result-header" style="border-left: 4px solid ${severityColors[analysis.severity]};">
        <div class="labs-result-icon" style="color: ${severityColors[analysis.severity]};">
          <i class="fas ${analysis.icon || severityIcons[analysis.severity]}"></i>
        </div>
        <div class="labs-result-title">
          <h3>${analysis.title}</h3>
          <span class="labs-severity-tag ${analysis.severity}">
            <i class="fas ${severityIcons[analysis.severity]}"></i> ${analysis.severity.toUpperCase()}
          </span>
        </div>
      </div>

      <div class="labs-result-body">
        ${analysis.technique ? `
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-tag"></i> Attack Technique
          </div>
          <div class="labs-result-value">${analysis.technique}</div>
        </div>
        ` : ''}

        ${analysis.owasp ? `
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-shield-alt"></i> OWASP Classification
          </div>
          <div class="labs-result-value">${analysis.owasp}</div>
        </div>
        ` : ''}

        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-code"></i> Payload
          </div>
          <div class="labs-code-display">${escapeHtml(payload)}</div>
        </div>

        ${labType === 'sql' ? `
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-database"></i> Injected Query
          </div>
          <div class="labs-code-display">SELECT * FROM users WHERE username='${escapeHtml(payload)}' AND password='...'</div>
        </div>
        ` : ''}

        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-microscope"></i> Analysis
          </div>
          <div class="labs-result-text">${analysis.description}</div>
        </div>

        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-exclamation-triangle"></i> Impact
          </div>
          <div class="labs-result-text labs-impact-text">${analysis.impact}</div>
        </div>

        ${analysis.mitigation && analysis.mitigation.length > 0 ? `
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-shield-halved"></i> Mitigation Strategies
          </div>
          <ul class="labs-mitigation-list">
            ${analysis.mitigation.map(item => `<li><i class="fas fa-check"></i> ${item}</li>`).join('')}
          </ul>
        </div>
        ` : ''}
      </div>

      <div class="labs-result-footer">
        <button class="labs-btn labs-btn-secondary" onclick="copyText('${escapeHtml(payload).replace(/'/g, "\\'")}')">
          <i class="fas fa-copy"></i> Copy Payload
        </button>
      </div>
    </div>
  `;

  output.innerHTML = html;
  showToast('Analysis complete', 'success');
}

function renderSessionAnalysis(output, data) {
  const html = `
    <div class="labs-result-container" style="animation: slideInUp 0.5s ease;">
      <div class="labs-strength-display">
        <div class="labs-strength-header">
          <span>Token Strength Assessment</span>
          <span class="labs-strength-value ${data.strengthClass}">${data.strengthLevel}</span>
        </div>
        <div class="labs-strength-bar-container">
          <div class="labs-strength-bar ${data.strengthClass}" style="width: ${data.strength}%;">
            <div class="labs-strength-shimmer"></div>
          </div>
        </div>
        <div class="labs-strength-score">${data.strength}/100</div>
      </div>

      <div class="labs-result-body">
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-list-check"></i> Token Properties
          </div>
          <div class="labs-properties-grid">
            <div class="labs-property-item">
              <span>Length:</span>
              <span>${data.length} chars ${data.length >= 32 ? '✓' : '✗'}</span>
            </div>
            <div class="labs-property-item">
              <span>Numbers:</span>
              <span>${data.hasNumbers ? 'Yes ✓' : 'No ✗'}</span>
            </div>
            <div class="labs-property-item">
              <span>Lowercase:</span>
              <span>${data.hasLowercase ? 'Yes ✓' : 'No ✗'}</span>
            </div>
            <div class="labs-property-item">
              <span>Uppercase:</span>
              <span>${data.hasUppercase ? 'Yes ✓' : 'No ✗'}</span>
            </div>
            <div class="labs-property-item">
              <span>Special Chars:</span>
              <span>${data.hasSpecialChars ? 'Yes ✓' : 'No ✗'}</span>
            </div>
            <div class="labs-property-item">
              <span>Randomness:</span>
              <span>${data.isSequential && data.isCommon ? 'Good ✓' : 'Poor ✗'}</span>
            </div>
          </div>
        </div>

        ${data.issues.length > 0 ? `
        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-exclamation-triangle"></i> Security Issues (${data.issues.length})
          </div>
          <ul class="labs-issues-list">
            ${data.issues.map(issue => `<li><i class="fas fa-times-circle"></i> ${issue}</li>`).join('')}
          </ul>
        </div>
        ` : ''}

        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-shield-halved"></i> Security Recommendations
          </div>
          <ul class="labs-mitigation-list">
            ${data.recommendations.map(rec => `<li><i class="fas fa-check"></i> ${rec}</li>`).join('')}
          </ul>
        </div>

        <div class="labs-result-section">
          <div class="labs-result-label">
            <i class="fas fa-key"></i> Secure Token Example
          </div>
          <div class="labs-code-display labs-secure-example">
            7f3a9b2e-5c8d-4e1f-9a6b-3d2c8e7f1a4b-9k8j7h6g5f4d3s2a1
          </div>
          <p class="labs-example-note">Generated using cryptographically secure random number generator</p>
        </div>
      </div>


    </div>
  `;

  output.innerHTML = html;
  showToast('Token analysis complete', 'success');
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function showLoadingAnimation(output) {
  output.innerHTML = `
    <div class="labs-loading">
      <div class="labs-loading-spinner">
        <div class="labs-spinner-ring"></div>
        <div class="labs-spinner-ring"></div>
        <div class="labs-spinner-ring"></div>
      </div>
      <h4>Analyzing Payload...</h4>
      <p>Running security analysis</p>
      <div class="labs-loading-progress">
        <div class="labs-loading-bar"></div>
      </div>
    </div>
  `;
}

function loadPayload(labType, payload) {
  const input = document.getElementById(`${labType}-input`);
  if (input) {
    input.value = payload;
    input.focus();
    
    // Visual feedback
    input.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.3)';
    setTimeout(() => {
      input.style.boxShadow = '';
    }, 500);
    
    showToast('Payload loaded', 'success');
  }
}

function resetLab(labType) {
  const input = document.getElementById(`${labType}-input`);
  const output = document.getElementById(`${labType}-output`);
  
  if (input) input.value = '';
  if (output) {
    output.innerHTML = `
      <div class="labs-output-empty">
        <div class="labs-empty-icon">
          <i class="fas fa-flask"></i>
        </div>
        <h4>Ready to Analyze</h4>
        <p>Enter a payload and click Execute to see detailed analysis</p>
      </div>
    `;
  }
  
  showToast('Lab reset', 'info');
}

function copyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  
  try {
    document.execCommand('copy');
    showToast('Copied to clipboard!', 'success');
  } catch (err) {
    showToast('Failed to copy', 'error');
  }
  
  document.body.removeChild(textarea);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container') || createToastContainer();
  
  const toast = document.createElement('div');
  toast.className = `labs-toast labs-toast-${type}`;
  
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };
  
  toast.innerHTML = `
    <i class="fas ${icons[type]}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const container = document.createElement('div');
  container.id = 'toast-container';
  document.body.appendChild(container);
  return container;
}

// ========================================
// ANIMATIONS
// ========================================

function animateHeroStats() {
  const stats = document.querySelectorAll('.labs-stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    animateCounter(stat, 0, target, 2000);
  });
}

function animateCounter(element, start, end, duration) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current);
  }, 16);
}

function animateTerminalCursor() {
  setInterval(() => {
    document.querySelectorAll('.labs-prompt-cursor').forEach(cursor => {
      cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
    });
  }, 530);
}

function initializeParticles() {
  // Animated particles are handled by CSS
  // This function can be extended for more complex animations
}

// ========================================
// FILTER FUNCTIONALITY
// ========================================

function filterPayloads(button, filter) {
  // Update active button
  button.parentElement.querySelectorAll('.labs-filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  button.classList.add('active');
  
  // Filter cards
  const cards = button.closest('.labs-library').querySelectorAll('.labs-payload-card');
  cards.forEach(card => {
    if (filter === 'all' || card.getAttribute('data-severity') === filter) {
      card.style.display = '';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, 50);
    } else {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.8)';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

// ========================================
// EXPORT FUNCTIONALITY
// ========================================

function exportResults(labType) {
  showToast('Export feature coming soon!', 'info');
  // This can be implemented to export results as PDF or JSON
}

function clearLabHistory(labType) {
  resetLab(labType);
  showToast('History cleared', 'info');
}

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', function(e) {
  // Ctrl/Cmd + Enter to execute
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    const activePanel = document.querySelector('.labs-panel.active');
    if (activePanel) {
      const labType = activePanel.id.replace('lab-', '');
      executePayload(labType);
    }
  }
  
  // Ctrl/Cmd + K to clear
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const activePanel = document.querySelector('.labs-panel.active');
    if (activePanel) {
      const labType = activePanel.id.replace('lab-', '');
      resetLab(labType);
    }
  }
});

// ========================================
// CSS ANIMATIONS
// ========================================

const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
