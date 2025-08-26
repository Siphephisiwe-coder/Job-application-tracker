// Get form & fields
const jobForm = document.getElementById('job-form');
const companyInput = document.getElementById('company-name');
const titleInput = document.getElementById('job-title');
const statusInput = document.getElementById('application-status');
const dateInput = document.getElementById('date-applied');
const notesInput = document.getElementById('notes');
const tableBody = document.getElementById('job-table-body');

// Add event listener to form submission
jobForm.addEventListener('submit', function(e) {
  e.preventDefault(); // stop page reload

  // Build job object
  const job = {
    company: companyInput.value,
    title: titleInput.value,
    status: statusInput.value,
    date: dateInput.value,
    notes: notesInput.value
  };

  // Get existing jobs from localStorage or empty array
  let jobs = JSON.parse(localStorage.getItem('jobs')) || [];

  // Add new job
  jobs.push(job);

  // Save back to localStorage
  localStorage.setItem('jobs', JSON.stringify(jobs));

  // Clear form fields
  jobForm.reset();

  // Re-render table
  renderJobs();
});

// Function to render jobs in table
function renderJobs() {
  tableBody.innerHTML = ''; // Clear current rows

  let jobs = JSON.parse(localStorage.getItem('jobs')) || [];

  jobs.forEach((job, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${job.company}</td>
      <td>${job.title}</td>
      <td>${job.status}</td>
      <td>${job.date}</td>
      <td>${job.notes}</td>
      <td><button class="delete-btn" data-index="${index}">Delete</button></td>
    `;

    tableBody.appendChild(row);
  });

  // Add delete functionality
  const deleteButtons = document.querySelectorAll('.delete-btn');
  deleteButtons.forEach(button => {
    button.addEventListener('click', function() {
      const index = this.getAttribute('data-index');
      deleteJob(index);
    });
  });
}

function deleteJob(index) {
  let jobs = JSON.parse(localStorage.getItem('jobs')) || [];

  jobs.splice(index, 1); // Remove 1 item

  localStorage.setItem('jobs', JSON.stringify(jobs));

  renderJobs(); // Refresh
}

renderJobs();

const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

themeToggleBtn.addEventListener('click', () => {
  const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

const chatbot = document.getElementById('chatbot-container');
const toggleBtn = document.getElementById('chat-toggle');
const closeBtn = document.getElementById('close-chatbot');
const chatBody = document.getElementById('chat-body');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

toggleBtn.addEventListener('click', () => {
  chatbot.classList.toggle('hidden');
});

closeBtn.addEventListener('click', () => {
  chatbot.classList.add('hidden');
});

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = userInput.value.trim();
  if (msg === '') return;

  appendMessage('user', msg);
  userInput.value = '';

  setTimeout(() => {
    const reply = getBotReply(msg);
    appendMessage('bot', reply);
  }, 600);
});

function appendMessage(sender, text) {
  const div = document.createElement('div');
  div.classList.add(sender === 'bot' ? 'bot-msg' : 'user-msg');
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes('status') || message.includes('applied')) {
    return "Check the job table for your application statuses.";
  } else if (message.includes('how many')) {
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    return `You've applied to ${jobs.length} job(s).`;
  } else if (message.includes('help')) {
    return "Ask me about your jobs, status, or anything tracker-related.";
  } else {
    return "I'm still learning... but you can check the tracker for now!";
  }
}

const fallbackReplies = [
  "Hmm... I'm still learning. Try asking about your job applications.",
  "I’m not sure how to help with that yet 🫣",
  "Good question! But I only know job tracking things for now.",
  "That’s beyond my knowledge… for now 😉"
];

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes('status') || message.includes('applied')) {
    return "Check the job table for your application statuses.";
  } else if (message.includes('how many')) {
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    return `You've applied to ${jobs.length} job(s).`;
  } else if (message.includes('increase') && message.includes('chances')) {
    return "Try tailoring your resume to each job, writing great cover letters, and applying early.";
  } else if (message.includes('interview')) {
    return "Prepare by researching the company, practicing common questions, and being confident!";
  } else {
    // Pick a random fallback reply
    return fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
  }
}

document.getElementById("clear-chat").addEventListener("click", () => {
  document.getElementById("chat-log").innerHTML = '';
});
m