// Supabase client
const SUPABASE_URL = 'https://ihnktuvylgftcaollsxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlobmt0dXZ5bGdmdGNhb2xsc3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMjg2MDIsImV4cCI6MjA3MzcwNDYwMn0.R4OD_C9-FV5N0IPdKKnqFx6UZsouVri4aKKCKCmnq5o';

window.db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Session helpers
function currentUser() {
  const raw = localStorage.getItem('af_user');
  return raw ? JSON.parse(raw) : null;
}

function setUser(user) {
  localStorage.setItem('af_user', JSON.stringify(user));
}

function clearUser() {
  localStorage.removeItem('af_user');
}

// UI helpers
function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }

async function logout() {
  clearUser();
  location.reload();
}
