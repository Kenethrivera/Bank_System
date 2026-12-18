// This file drives only the static portfolio preview. No banking actions are sent.
const main = document.querySelector('.admin-main');
const dashboard = main.innerHTML;
const heading = (title, subtitle) => `<header class="page-top"><div><h1>${title}</h1><p>${subtitle}</p></div><span class="demo">Sample data</span></header>`;
const panel = (title, contents) => `<section class="card panel"><div class="panel-heading"><h2>${title}</h2></div>${contents}</section>`;
const table = (columns, rows) => `<div class="card table-wrap"><table><thead><tr>${columns.map(column => `<th>${column}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const badge = (text, style) => `<span class="badge ${style}">${text}</span>`;

const pages = {
  dashboard,
  accounts: heading('Account Management', 'Review customer accounts and balances.') +
    `<div class="mini-grid">${panel('Approved Accounts', '<div class="metric">1,284</div><p class="muted small">Active customer accounts</p>')}${panel('Pending Review', '<div class="metric">18</div><p class="muted small">Awaiting account approval</p>')}</div>` +
    table(['Account', 'Customer', 'Type', 'Balance', 'Status'], [
      ['BYD-100284', 'Maria Santos', 'Savings', '₱48,750.00', badge('Approved', 'approved')],
      ['BYD-100285', 'Daniel Reyes', 'Savings', '₱24,180.50', badge('Approved', 'approved')],
      ['BYD-100286', 'Andrea Cruz', 'Savings', '₱82,640.25', badge('Pending', 'pending')],
      ['BYD-100287', 'Jose Mendoza', 'Savings', '₱16,320.00', badge('Approved', 'approved')]
    ]),
  transactions: heading('Transactions', 'Monitor recent activity across customer accounts.') +
    `<div class="mini-grid">${panel('Transactions Today', '<div class="metric">124</div><p class="muted small">Cash in, cash out, and transfers</p>')}${panel('Total Volume', '<div class="metric">₱945,680.00</div><p class="muted small">Processed today</p>')}</div>` +
    table(['Date', 'Customer', 'Type', 'Amount', 'Status'], [
      ['Dec 16, 2026', 'Maria Santos', 'Cash In', '<span class="positive">+₱12,500.00</span>', badge('Completed', 'approved')],
      ['Dec 15, 2026', 'Daniel Reyes', 'Send Money', '<span class="negative">−₱3,250.00</span>', badge('Completed', 'approved')],
      ['Dec 14, 2026', 'Andrea Cruz', 'Received Money', '<span class="positive">+₱8,000.00</span>', badge('Completed', 'approved')],
      ['Dec 12, 2026', 'Jose Mendoza', 'Cash Out', '<span class="negative">−₱1,500.00</span>', badge('Completed', 'approved')]
    ]),
  savings: heading('Savings', 'View savings accounts and deposit activity.') +
    `<div class="mini-grid">${panel('Total Savings', '<div class="metric">₱8,240,500.00</div><p class="muted small">Across all savings products</p>')}${panel('Savings Accounts', '<div class="metric">826</div><p class="muted small">Regular and fixed savings</p>')}</div>` +
    table(['Savings ID', 'Customer', 'Product', 'Balance', 'Status'], [
      ['SAV-10284', 'Maria Santos', 'Regular Savings', '₱32,400.00', badge('Active', 'approved')],
      ['FIX-10285', 'Daniel Reyes', 'Fixed Savings', '₱75,000.00', badge('Active', 'approved')],
      ['SAV-10286', 'Andrea Cruz', 'Regular Savings', '₱42,800.00', badge('Active', 'approved')]
    ]),
  loan: heading('Loan Management', 'Review loan applications and repayment status.') +
    `<div class="mini-grid">${panel('Active Loans', '<div class="metric">214</div><p class="muted small">Currently being repaid</p>')}${panel('Pending Applications', '<div class="metric">12</div><p class="muted small">Awaiting review</p>')}</div>` +
    table(['Loan ID', 'Customer', 'Type', 'Amount', 'Status'], [
      ['LN-2041', 'Maria Santos', 'Personal Loan', '₱30,000.00', badge('Approved', 'approved')],
      ['LN-2042', 'Daniel Reyes', 'Auto Loan', '₱180,000.00', badge('Pending', 'pending')],
      ['LN-2043', 'Jose Mendoza', 'Business Loan', '₱75,000.00', badge('Approved', 'approved')]
    ]),
  faq: heading('FAQs', 'Common questions about BYD Bank services.') +
    `<div class="faq-list">${panel('How do customers add money?', '<p>Customers can choose an over-the-counter partner, a cash in machine, or a participating store.</p>')}${panel('How are loan applications reviewed?', '<p>Administrators review each application and update its status in the loan management area.</p>')}${panel('Where can customers see transactions?', '<p>Transaction history is available from the customer dashboard.</p>')}</div>`,
  admins: heading('Admin Management', 'View administrator accounts for the bank.') +
    table(['Employee ID', 'Name', 'Email', 'Role', 'Status'], [
      ['ADM-0001', 'Alex Rivera', 'alex.rivera@example.com', 'Admin', badge('Active', 'approved')],
      ['ADM-0002', 'Lea Torres', 'lea.torres@example.com', 'Admin', badge('Active', 'approved')],
      ['ADM-0003', 'Noel Garcia', 'noel.garcia@example.com', 'Admin', badge('Active', 'approved')]
    ]),
  profile: heading('Admin Profile', 'Account details for this preview administrator.') +
    `<div class="profile-panel card panel"><div class="profile-avatar">AR</div><div><h2>Alex Rivera</h2><p class="muted small">Bank Administrator</p><div class="profile-details"><div><span>Employee ID</span><strong>ADM-0001</strong></div><div><span>Email</span><strong>alex.rivera@example.com</strong></div><div><span>Role</span><strong>Admin</strong></div></div></div></div>`,
  logout: heading('Portfolio Preview', 'This is a static demonstration of the BYD Bank interface.') +
    `<div class="card panel"><h2>Preview mode</h2><p class="muted">There is no live session to sign out of.</p><a class="preview-button" href="#dashboard">Return to Dashboard</a></div>`
};

function showPage() {
  const requested = window.location.hash.slice(1);
  const page = Object.hasOwn(pages, requested) ? requested : 'dashboard';
  main.innerHTML = pages[page];
  document.querySelectorAll('.side-link').forEach(link => {
    const active = link.getAttribute('href') === `#${page}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `BYD Bank — ${page === 'faq' ? 'FAQs' : page.charAt(0).toUpperCase() + page.slice(1)} Preview`;
  window.scrollTo(0, 0);
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const page = link.getAttribute('href').slice(1);
  if (!Object.hasOwn(pages, page)) return;
  event.preventDefault();
  if (window.location.hash !== `#${page}`) window.location.hash = page;
  else showPage();
});
window.addEventListener('hashchange', showPage);
showPage();
