const STORAGE_KEY = 'momentum-ai-v1';
const DAILY_GOALS = { calories: 2000, protein: 120, water: 8 };
const emptyState = () => ({ date: new Date().toDateString(), foods: [], water: 0, habits: {} });
let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.date === new Date().toDateString()) return { ...emptyState(), ...saved };
  } catch (error) { console.warn('Could not load saved progress:', error); }
  return emptyState();
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function totals() { return state.foods.reduce((sum, food) => ({ calories: sum.calories + food.calories, protein: sum.protein + food.protein }), { calories: 0, protein: 0 }); }
function render() {
  const total = totals();
  document.querySelector('#caloriesValue').textContent = total.calories.toLocaleString();
  document.querySelector('#proteinValue').textContent = total.protein.toLocaleString();
  document.querySelector('#waterValue').textContent = state.water;
  document.querySelector('#calorieBar').style.width = `${Math.min(100, total.calories / DAILY_GOALS.calories * 100)}%`;
  document.querySelector('#proteinBar').style.width = `${Math.min(100, total.protein / DAILY_GOALS.protein * 100)}%`;
  document.querySelector('#calorieRemaining').textContent = `${Math.max(0, DAILY_GOALS.calories - total.calories).toLocaleString()} kcal remaining`;
  document.querySelector('#proteinRemaining').textContent = `${Math.max(0, DAILY_GOALS.protein - total.protein)} g to goal`;
  document.querySelector('#foodCount').textContent = `${state.foods.length} ${state.foods.length === 1 ? 'entry' : 'entries'}`;
  const list = document.querySelector('#foodList');
  list.replaceChildren();
  if (!state.foods.length) {
    const empty = document.createElement('li'); empty.className = 'empty-state'; empty.textContent = 'Your food entries will appear here.'; list.append(empty);
  } else state.foods.forEach((food, index) => {
    const item = document.createElement('li');
    const name = document.createElement('span'); name.textContent = food.name;
    const amount = document.createElement('span'); amount.textContent = `${food.calories} kcal · ${food.protein}g protein`;
    const remove = document.createElement('button'); remove.className = 'quiet-button'; remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Remove ${food.name}`);
    remove.addEventListener('click', () => { state.foods.splice(index, 1); saveState(); render(); });
    item.append(name, amount, remove); list.append(item);
  });
  document.querySelectorAll('[data-habit]').forEach(input => { input.checked = Boolean(state.habits[input.dataset.habit]); });
  const completed = Object.values(state.habits).filter(Boolean).length;
  document.querySelector('#habitDone').textContent = `${completed}/4`;
  document.querySelector('#habitBar').style.width = `${completed / 4 * 100}%`;
}

document.querySelector('#todayLabel').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());
document.querySelector('#foodForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#foodName').value.trim();
  const calories = Number(document.querySelector('#foodCalories').value);
  const protein = Number(document.querySelector('#foodProtein').value);
  if (!name || !Number.isFinite(calories) || !Number.isFinite(protein) || calories < 0 || protein < 0) return;
  state.foods.push({ name, calories, protein }); saveState(); render(); event.target.reset(); document.querySelector('#foodName').focus();
});
document.querySelector('#addWater').addEventListener('click', () => { state.water = Math.min(99, state.water + 1); saveState(); render(); });
document.querySelector('#removeWater').addEventListener('click', () => { state.water = Math.max(0, state.water - 1); saveState(); render(); });
document.querySelectorAll('[data-habit]').forEach(input => input.addEventListener('change', () => { state.habits[input.dataset.habit] = input.checked; saveState(); render(); }));
render();