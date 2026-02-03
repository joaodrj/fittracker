// FitTracker - Aplicação de Controle de Treino e Alimentação
// Autor: Claude AI
// Data: 2026

// ===== CONFIGURAÇÃO INICIAL =====
const APP_VERSION = '1.0.0';
const STORAGE_KEY = 'fittracker_data';

// ===== BANCO DE DADOS DE ALIMENTOS =====
const FOOD_DATABASE = {
    'arroz_branco': { name: 'Arroz branco', calories: 130, units: ['concha', 'g'], unitCalories: { 'concha': 130, 'g': 1.3 } },
    'feijao': { name: 'Feijão', calories: 77, units: ['concha', 'g'], unitCalories: { 'concha': 77, 'g': 0.77 } },
    'frango_frito': { name: 'Frango frito', calories: 246, units: ['unidade', 'g'], unitCalories: { 'unidade': 246, 'g': 2.46 } },
    'frango_assado_coxa': { name: 'Frango assado (coxa)', calories: 211, units: ['unidade', 'g'], unitCalories: { 'unidade': 211, 'g': 2.11 } },
    'carne_moida': { name: 'Carne moída', calories: 250, units: ['concha', 'g'], unitCalories: { 'concha': 250, 'g': 2.5 } },
    'carne_assada': { name: 'Carne assada', calories: 220, units: ['pedaço', 'g'], unitCalories: { 'pedaço': 220, 'g': 2.2 } },
    'linguica_assada': { name: 'Linguiça assada', calories: 300, units: ['unidade', 'g'], unitCalories: { 'unidade': 300, 'g': 3.0 } },
    'batata_doce': { name: 'Batata doce', calories: 86, units: ['unidade', 'g'], unitCalories: { 'unidade': 86, 'g': 0.86 } },
    'cenoura_ralada': { name: 'Cenoura ralada', calories: 25, units: ['colher', 'g'], unitCalories: { 'colher': 25, 'g': 0.25 } },
    'pao_de_queijo': { name: 'Pão de queijo', calories: 170, units: ['unidade', 'g'], unitCalories: { 'unidade': 170, 'g': 1.7 } },
    'cafe_coado': { name: 'Café coado', calories: 2, units: ['xícara', 'ml'], unitCalories: { 'xícara': 2, 'ml': 0.01 } },
    'pastel_frito': { name: 'Pastel frito', calories: 280, units: ['unidade', 'g'], unitCalories: { 'unidade': 280, 'g': 2.8 } },
    'coca_zero': { name: 'Coca-Cola Zero (lata)', calories: 0, units: ['lata', 'ml'], unitCalories: { 'lata': 0, 'ml': 0 } },
    'cerveja': { name: 'Cerveja', calories: 150, units: ['lata', 'ml'], unitCalories: { 'lata': 150, 'ml': 0.5 } }
};

// Alimentos customizados (salvos no appData)
let customFoods = {};

// ===== BANCO DE EXERCÍCIOS =====
const EXERCISES = {
    fatLoss: {
        treino_a: {
            name: 'Treino A - Peito e Tríceps',
            exercises: [
                { name: 'Supino máquina', sets: '3x15', rest: '60s' },
                { name: 'Crucifixo máquina', sets: '3x15', rest: '60s' },
                { name: 'Crossover', sets: '3x15', rest: '60s' },
                { name: 'Tríceps pulley', sets: '3x15', rest: '45s' },
                { name: 'Tríceps testa', sets: '3x15', rest: '45s' }
            ]
        },
        treino_b: {
            name: 'Treino B - Costas e Bíceps',
            exercises: [
                { name: 'Puxada frontal', sets: '3x15', rest: '60s' },
                { name: 'Remada sentada', sets: '3x15', rest: '60s' },
                { name: 'Remada curvada', sets: '3x15', rest: '60s' },
                { name: 'Rosca direta', sets: '3x15', rest: '45s' },
                { name: 'Rosca martelo', sets: '3x15', rest: '45s' }
            ]
        },
        treino_c: {
            name: 'Treino C - Pernas e Ombros',
            exercises: [
                { name: 'Leg press', sets: '3x15', rest: '90s' },
                { name: 'Cadeira extensora', sets: '3x15', rest: '60s' },
                { name: 'Cadeira flexora', sets: '3x15', rest: '60s' },
                { name: 'Desenvolvimento máquina', sets: '3x15', rest: '60s' },
                { name: 'Elevação lateral', sets: '3x15', rest: '45s' }
            ]
        }
    },
    hypertrophy: {
        treino_a: {
            name: 'Treino A - Peito e Tríceps',
            exercises: [
                { name: 'Supino máquina', sets: '4x8', rest: '90s' },
                { name: 'Crucifixo máquina', sets: '4x8', rest: '90s' },
                { name: 'Crossover', sets: '3x10', rest: '60s' },
                { name: 'Tríceps pulley', sets: '4x10', rest: '60s' },
                { name: 'Tríceps testa', sets: '3x10', rest: '60s' }
            ]
        },
        treino_b: {
            name: 'Treino B - Costas e Bíceps',
            exercises: [
                { name: 'Puxada frontal', sets: '4x8', rest: '90s' },
                { name: 'Remada sentada', sets: '4x8', rest: '90s' },
                { name: 'Remada curvada', sets: '3x10', rest: '60s' },
                { name: 'Rosca direta', sets: '4x10', rest: '60s' },
                { name: 'Rosca martelo', sets: '3x10', rest: '60s' }
            ]
        },
        treino_c: {
            name: 'Treino C - Pernas e Ombros',
            exercises: [
                { name: 'Leg press', sets: '4x8', rest: '120s' },
                { name: 'Cadeira extensora', sets: '4x10', rest: '90s' },
                { name: 'Cadeira flexora', sets: '4x10', rest: '90s' },
                { name: 'Desenvolvimento máquina', sets: '4x8', rest: '90s' },
                { name: 'Elevação lateral', sets: '3x12', rest: '60s' }
            ]
        }
    }
};

// ===== CONQUISTAS =====
const ACHIEVEMENTS = [
    { id: 'first_week', name: 'Primeira Semana', description: '7 dias consecutivos', icon: '🏆', requirement: 7 },
    { id: 'ten_workouts', name: '10 Treinos', description: '10 treinos realizados', icon: '💪', requirement: 10 },
    { id: 'one_month', name: '1 Mês', description: '30 dias de consistência', icon: '🎯', requirement: 30 },
    { id: 'goal_weight', name: 'Meta de Peso', description: 'Atingiu o peso meta', icon: '⭐', requirement: 'weight' }
];

// ===== ESTADO DA APLICAÇÃO =====
let appData = {
    profile: {
        age: 32,
        height: 175,
        weight: 79.4,
        goalWeight: 75,
        phase: 'fat-loss',
        frequency: 3
    },
    workouts: [],
    nutrition: [],
    measurements: [],
    weights: [],
    achievements: [],
    photos: [],
    customFoods: {},
    settings: {
        dailyCalories: 1900,
        waterGoal: 8
    },
    firebaseConfig: null
};

let currentMeal = null;
let weightChart = null;
let measurementsChart = null;
let firebaseDb = null;
let syncEnabled = false;

// ===== FUNÇÕES DE UTILIDADE =====
function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR');
}

function getTodayString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

function getWeekDates() {
    const dates = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
}

// ===== GERENCIAMENTO DE DADOS =====
function loadData() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        appData = JSON.parse(stored);
        
        // Garantir que customFoods existe
        if (!appData.customFoods) {
            appData.customFoods = {};
        }
        
        // Carregar alimentos customizados
        customFoods = appData.customFoods;
    } else {
        // Dados iniciais
        initializeData();
    }
    
    // Verificar se tem configuração do Firebase
    if (appData.firebaseConfig) {
        initFirebase();
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    
    // Sincronizar com Firebase se estiver ativado
    if (syncEnabled && firebaseDb) {
        syncToFirebase();
    }
}

function initializeData() {
    // Adicionar peso inicial
    appData.weights.push({
        date: getTodayString(),
        weight: 79.4
    });
    
    // Adicionar primeiro treino exemplo
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    appData.workouts.push({
        date: yesterday.toISOString().split('T')[0],
        workout: 'treino_a',
        completed: true
    });
    
    saveData();
}

function exportData() {
    const dataStr = JSON.stringify(appData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fittracker-backup-${getTodayString()}.json`;
    link.click();
}

function clearAllData() {
    if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

// ===== NAVEGAÇÃO =====
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const sectionName = item.dataset.section;
            
            // Atualizar navegação
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Atualizar seções
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(`${sectionName}-section`).classList.add('active');
            
            // Atualizar conteúdo específico da seção
            if (sectionName === 'workout') {
                renderWorkoutPlan();
                renderWorkoutHistory();
            } else if (sectionName === 'nutrition') {
                renderNutrition();
            } else if (sectionName === 'progress') {
                renderProgress();
            } else if (sectionName === 'dashboard') {
                renderDashboard();
            }
        });
    });
}

// ===== DASHBOARD =====
function renderDashboard() {
    // Data atual
    const today = new Date();
    document.getElementById('current-date').textContent = today.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Streak
    const streak = calculateStreak();
    document.getElementById('streak-count').textContent = streak;
    document.getElementById('streak-fill').style.width = `${Math.min(streak / 7 * 100, 100)}%`;
    
    // Status do treino
    const todayWorkout = getTodayWorkout();
    const workoutStatusCard = document.getElementById('workout-status');
    const workoutStatusText = document.getElementById('workout-status-text');
    const markWorkoutBtn = document.getElementById('mark-workout-btn');
    
    if (todayWorkout && todayWorkout.completed) {
        workoutStatusText.textContent = 'Concluído ✓';
        workoutStatusCard.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
        workoutStatusCard.style.color = 'white';
        markWorkoutBtn.style.display = 'none';
    } else {
        workoutStatusText.textContent = 'Não realizado';
        workoutStatusCard.style.background = '';
        workoutStatusCard.style.color = '';
        markWorkoutBtn.style.display = 'inline-block';
    }
    
    // Calorias
    const todayNutrition = getTodayNutrition();
    const totalCalories = calculateTotalCalories(todayNutrition);
    document.getElementById('calories-consumed').textContent = totalCalories;
    const caloriesProgress = (totalCalories / appData.settings.dailyCalories) * 100;
    document.getElementById('calories-progress').style.width = `${Math.min(caloriesProgress, 100)}%`;
    
    // Água
    const waterConsumed = todayNutrition?.water || 0;
    document.getElementById('water-consumed').textContent = waterConsumed;
    
    // Próximo treino
    renderNextWorkout();
    
    // Conquistas
    renderAchievementsPreview();
    
    // Peso atual no header
    if (appData.weights.length > 0) {
        const latestWeight = appData.weights[appData.weights.length - 1].weight;
        document.getElementById('header-weight').textContent = `${latestWeight}kg`;
    }
}

function calculateStreak() {
    if (appData.workouts.length === 0) return 0;
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 365; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(checkDate.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];
        
        const workout = appData.workouts.find(w => w.date === dateStr && w.completed);
        
        if (workout) {
            streak++;
        } else if (i > 0) {
            break;
        }
    }
    
    return streak;
}

function getTodayWorkout() {
    const today = getTodayString();
    return appData.workouts.find(w => w.date === today);
}

function getTodayNutrition() {
    const today = getTodayString();
    return appData.nutrition.find(n => n.date === today);
}

function calculateTotalCalories(nutrition) {
    if (!nutrition || !nutrition.meals) return 0;
    
    let total = 0;
    Object.values(nutrition.meals).forEach(meal => {
        meal.forEach(food => {
            total += food.calories;
        });
    });
    
    return Math.round(total);
}

function renderNextWorkout() {
    const today = new Date().getDay(); // 0 = domingo, 1 = segunda, etc.
    const frequency = appData.profile.frequency;
    
    let workoutType = 'treino_a';
    if (frequency === 3) {
        // Segunda, Quarta, Sexta
        if (today === 1 || today === 2) workoutType = 'treino_a';
        else if (today === 3 || today === 4) workoutType = 'treino_b';
        else workoutType = 'treino_c';
    }
    
    const phase = appData.profile.phase === 'fat-loss' ? 'fatLoss' : 'hypertrophy';
    const workout = EXERCISES[phase][workoutType];
    
    document.getElementById('next-workout-name').textContent = workout.name;
}

function renderAchievementsPreview() {
    const container = document.getElementById('achievements-preview');
    const unlocked = appData.achievements.slice(-3);
    
    if (unlocked.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">Nenhuma conquista ainda</p>';
        return;
    }
    
    container.innerHTML = unlocked.map(id => {
        const achievement = ACHIEVEMENTS.find(a => a.id === id);
        return `
            <div class="achievement-item unlocked">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-name">${achievement.name}</div>
            </div>
        `;
    }).join('');
}

// ===== TREINO =====
function renderWorkoutPlan() {
    const container = document.getElementById('workout-plan');
    const phase = appData.profile.phase === 'fat-loss' ? 'fatLoss' : 'hypertrophy';
    const phaseName = appData.profile.phase === 'fat-loss' ? 'Emagrecimento' : 'Hipertrofia';
    
    document.getElementById('current-phase').textContent = phaseName;
    
    let html = '';
    Object.entries(EXERCISES[phase]).forEach(([key, workout]) => {
        html += `
            <div class="workout-day">
                <h4>${workout.name}</h4>
                ${workout.exercises.map(ex => `
                    <div class="exercise-item">
                        <div>
                            <div class="exercise-name">${ex.name}</div>
                            <div class="exercise-details">${ex.sets} • Descanso: ${ex.rest}</div>
                        </div>
                        <input type="text" class="load-input" placeholder="Carga" data-exercise="${ex.name}">
                    </div>
                `).join('')}
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function renderWorkoutHistory() {
    const container = document.getElementById('workout-history');
    const history = appData.workouts.filter(w => w.completed).reverse().slice(0, 10);
    
    if (history.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">Nenhum treino registrado</p>';
        return;
    }
    
    container.innerHTML = history.map(workout => {
        const phase = appData.profile.phase === 'fat-loss' ? 'fatLoss' : 'hypertrophy';
        const workoutData = EXERCISES[phase][workout.workout];
        
        return `
            <div class="history-item">
                <div>
                    <div class="history-date">${formatDate(workout.date)}</div>
                    <div class="history-workout">${workoutData?.name || 'Treino'}</div>
                </div>
            </div>
        `;
    }).join('');
}

function markWorkout() {
    const today = getTodayString();
    let todayWorkout = getTodayWorkout();
    
    if (!todayWorkout) {
        // Determinar qual treino fazer hoje
        const workoutCount = appData.workouts.filter(w => w.completed).length;
        const workoutTypes = ['treino_a', 'treino_b', 'treino_c'];
        const workoutType = workoutTypes[workoutCount % 3];
        
        todayWorkout = {
            date: today,
            workout: workoutType,
            completed: true
        };
        appData.workouts.push(todayWorkout);
    } else {
        todayWorkout.completed = true;
    }
    
    saveData();
    checkAchievements();
    renderDashboard();
    
    // Feedback visual
    alert('Treino marcado como concluído! 💪');
}

// ===== ALIMENTAÇÃO =====
function renderNutrition() {
    const todayNutrition = getTodayNutrition();
    
    if (!todayNutrition) {
        initializeTodayNutrition();
    }
    
    renderMeals();
    renderWeeklyNutrition();
    
    const totalCalories = calculateTotalCalories(todayNutrition);
    document.getElementById('nutrition-calories-consumed').textContent = totalCalories;
}

function initializeTodayNutrition() {
    const today = getTodayString();
    appData.nutrition.push({
        date: today,
        meals: {
            breakfast: [],
            lunch: [],
            snack: [],
            dinner: []
        },
        water: 0
    });
    saveData();
}

function renderMeals() {
    const todayNutrition = getTodayNutrition();
    if (!todayNutrition) return;
    
    const mealTypes = {
        breakfast: 'breakfast-items',
        lunch: 'lunch-items',
        snack: 'snack-items',
        dinner: 'dinner-items'
    };
    
    Object.entries(mealTypes).forEach(([meal, containerId]) => {
        const container = document.getElementById(containerId);
        const items = todayNutrition.meals[meal] || [];
        
        if (items.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary); font-size: 14px;">Nenhum alimento adicionado</p>';
        } else {
            container.innerHTML = items.map((food, index) => `
                <div class="food-item">
                    <span class="food-name">${food.name} (${food.quantity} ${food.unit})</span>
                    <div>
                        <span class="food-calories">${Math.round(food.calories)} kcal</span>
                        <button class="remove-food" onclick="removeFood('${meal}', ${index})">×</button>
                    </div>
                </div>
            `).join('');
        }
        
        // Atualizar total de calorias da refeição
        const mealCalories = items.reduce((sum, food) => sum + food.calories, 0);
        document.getElementById(`${meal}-calories`).textContent = `${Math.round(mealCalories)} kcal`;
    });
}

function renderWeeklyNutrition() {
    const container = document.getElementById('weekly-nutrition');
    const weekDates = getWeekDates();
    const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    container.innerHTML = weekDates.map(date => {
        const dayData = appData.nutrition.find(n => n.date === date);
        const calories = dayData ? calculateTotalCalories(dayData) : 0;
        const dayOfWeek = new Date(date).getDay();
        const isOverLimit = calories > appData.settings.dailyCalories;
        const isUnderLimit = calories > 0 && calories <= appData.settings.dailyCalories;
        
        return `
            <div class="day-nutrition ${isOverLimit ? 'over-limit' : ''} ${isUnderLimit ? 'under-limit' : ''}">
                <div class="day-name">${dayNames[dayOfWeek]}</div>
                <div class="day-calories">${calories || '-'}</div>
            </div>
        `;
    }).join('');
}

function setupFoodModal() {
    const modal = document.getElementById('food-modal');
    const addButtons = document.querySelectorAll('.add-food-btn');
    const closeButtons = modal.querySelectorAll('.modal-close');
    const cancelBtn = document.getElementById('cancel-food-btn');
    const confirmBtn = document.getElementById('add-food-confirm-btn');
    const foodSelect = document.getElementById('food-select');
    const foodUnit = document.getElementById('food-unit');
    const foodQuantity = document.getElementById('food-quantity');
    const caloriesPreview = document.getElementById('food-calories-preview');
    
    // Popular select de alimentos
    populateFoodSelect();
    
    // Atualizar unidades quando alimento mudar
    foodSelect.addEventListener('change', updateFoodUnits);
    foodQuantity.addEventListener('input', updateCaloriesPreview);
    foodUnit.addEventListener('change', updateCaloriesPreview);
    
    // Abrir modal
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentMeal = btn.dataset.meal;
            modal.classList.add('active');
            populateFoodSelect(); // Atualizar lista ao abrir
            updateFoodUnits();
        });
    });
    
    // Fechar modal
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    });
    
    cancelBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Adicionar alimento
    confirmBtn.addEventListener('click', () => {
        addFood();
        modal.classList.remove('active');
    });
}

function updateFoodUnits() {
    const foodSelect = document.getElementById('food-select');
    const foodUnit = document.getElementById('food-unit');
    const allFoods = getAllFoods();
    const selectedFood = allFoods[foodSelect.value];
    
    if (selectedFood) {
        foodUnit.innerHTML = selectedFood.units.map(unit => 
            `<option value="${unit}">${unit}</option>`
        ).join('');
    }
    
    updateCaloriesPreview();
}

function updateCaloriesPreview() {
    const foodSelect = document.getElementById('food-select');
    const foodUnit = document.getElementById('food-unit');
    const foodQuantity = document.getElementById('food-quantity');
    const caloriesPreview = document.getElementById('food-calories-preview');
    
    const allFoods = getAllFoods();
    const selectedFood = allFoods[foodSelect.value];
    
    if (selectedFood) {
        const quantity = parseFloat(foodQuantity.value) || 0;
        const unit = foodUnit.value;
        
        const caloriesPerUnit = selectedFood.unitCalories[unit];
        const totalCalories = caloriesPerUnit * quantity;
        
        caloriesPreview.textContent = Math.round(totalCalories);
    }
}

function addFood() {
    const foodSelect = document.getElementById('food-select');
    const foodUnit = document.getElementById('food-unit');
    const foodQuantity = document.getElementById('food-quantity');
    
    const allFoods = getAllFoods();
    const selectedFood = allFoods[foodSelect.value];
    const quantity = parseFloat(foodQuantity.value);
    const unit = foodUnit.value;
    const caloriesPerUnit = selectedFood.unitCalories[unit];
    const totalCalories = caloriesPerUnit * quantity;
    
    let todayNutrition = getTodayNutrition();
    if (!todayNutrition) {
        initializeTodayNutrition();
        todayNutrition = getTodayNutrition();
    }
    
    todayNutrition.meals[currentMeal].push({
        name: selectedFood.name,
        quantity: quantity,
        unit: unit,
        calories: totalCalories
    });
    
    saveData();
    renderNutrition();
    renderDashboard();
}

function removeFood(meal, index) {
    const todayNutrition = getTodayNutrition();
    todayNutrition.meals[meal].splice(index, 1);
    saveData();
    renderNutrition();
    renderDashboard();
}

// ===== ÁGUA =====
function setupWaterControls() {
    const plusBtn = document.getElementById('water-plus');
    const minusBtn = document.getElementById('water-minus');
    
    plusBtn.addEventListener('click', () => changeWater(1));
    minusBtn.addEventListener('click', () => changeWater(-1));
}

function changeWater(delta) {
    let todayNutrition = getTodayNutrition();
    
    if (!todayNutrition) {
        initializeTodayNutrition();
        todayNutrition = getTodayNutrition();
    }
    
    todayNutrition.water = Math.max(0, Math.min((todayNutrition.water || 0) + delta, appData.settings.waterGoal));
    
    saveData();
    renderDashboard();
}

// ===== PROGRESSO =====
function renderProgress() {
    renderWeightChart();
    renderMeasurementsChart();
    renderPhotoGallery();
    renderAchievements();
    renderWeightPrediction();
}

function renderWeightChart() {
    const ctx = document.getElementById('weight-chart');
    
    if (weightChart) {
        weightChart.destroy();
    }
    
    const weights = appData.weights.slice(-30); // Últimos 30 registros
    
    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: weights.map(w => formatDate(w.date)),
            datasets: [{
                label: 'Peso (kg)',
                data: weights.map(w => w.weight),
                borderColor: '#2d3748',
                backgroundColor: 'rgba(45, 55, 72, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Meta',
                data: weights.map(() => appData.profile.goalWeight),
                borderColor: '#28a745',
                borderDash: [5, 5],
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: appData.profile.goalWeight - 2,
                    max: Math.max(...weights.map(w => w.weight)) + 2
                }
            }
        }
    });
}

function renderMeasurementsChart() {
    const ctx = document.getElementById('measurements-chart');
    
    if (measurementsChart) {
        measurementsChart.destroy();
    }
    
    const measurements = appData.measurements.slice(-10);
    
    if (measurements.length === 0) {
        ctx.parentElement.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">Nenhuma medida registrada</p>';
        return;
    }
    
    measurementsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: measurements.map(m => formatDate(m.date)),
            datasets: [
                {
                    label: 'Cintura',
                    data: measurements.map(m => m.waist),
                    borderColor: '#dc3545',
                    tension: 0.4
                },
                {
                    label: 'Braço',
                    data: measurements.map(m => m.arm),
                    borderColor: '#007bff',
                    tension: 0.4
                },
                {
                    label: 'Perna',
                    data: measurements.map(m => m.leg),
                    borderColor: '#28a745',
                    tension: 0.4
                },
                {
                    label: 'Peito',
                    data: measurements.map(m => m.chest),
                    borderColor: '#ffc107',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            }
        }
    });
}

function renderPhotoGallery() {
    const container = document.getElementById('photo-gallery');
    
    if (appData.photos.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">Nenhuma foto adicionada</p>';
        return;
    }
    
    container.innerHTML = appData.photos.map(photo => `
        <div class="photo-item">
            <img src="${photo.url}" alt="${formatDate(photo.date)}">
        </div>
    `).join('');
}

function renderAchievements() {
    const container = document.getElementById('achievements-grid');
    
    container.innerHTML = ACHIEVEMENTS.map(achievement => {
        const unlocked = appData.achievements.includes(achievement.id);
        
        return `
            <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-name">${achievement.name}</div>
                <div style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
                    ${achievement.description}
                </div>
            </div>
        `;
    }).join('');
}

function renderWeightPrediction() {
    const currentWeight = appData.weights.length > 0 ? appData.weights[appData.weights.length - 1].weight : appData.profile.weight;
    const goalWeight = appData.profile.goalWeight;
    const weightDiff = currentWeight - goalWeight;
    
    // 500 kcal de déficit = 0.5kg por semana
    const weeksToGoal = Math.ceil(weightDiff / 0.5);
    const daysToGoal = weeksToGoal * 7;
    
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysToGoal);
    
    document.getElementById('weight-prediction').innerHTML = `
        Com um déficit de 500 kcal/dia, você deve atingir <strong>${goalWeight}kg</strong> 
        em aproximadamente <strong>${weeksToGoal} semanas</strong> 
        (${targetDate.toLocaleDateString('pt-BR')}).
        <br><br>
        Faltam <strong>${weightDiff.toFixed(1)}kg</strong> para sua meta.
    `;
}

function checkAchievements() {
    const streak = calculateStreak();
    const totalWorkouts = appData.workouts.filter(w => w.completed).length;
    const currentWeight = appData.weights.length > 0 ? appData.weights[appData.weights.length - 1].weight : appData.profile.weight;
    
    // Primeira semana
    if (streak >= 7 && !appData.achievements.includes('first_week')) {
        appData.achievements.push('first_week');
        showAchievementNotification('Primeira Semana! 🏆');
    }
    
    // 10 treinos
    if (totalWorkouts >= 10 && !appData.achievements.includes('ten_workouts')) {
        appData.achievements.push('ten_workouts');
        showAchievementNotification('10 Treinos Concluídos! 💪');
    }
    
    // 1 mês
    if (streak >= 30 && !appData.achievements.includes('one_month')) {
        appData.achievements.push('one_month');
        showAchievementNotification('1 Mês de Consistência! 🎯');
    }
    
    // Meta de peso
    if (currentWeight <= appData.profile.goalWeight && !appData.achievements.includes('goal_weight')) {
        appData.achievements.push('goal_weight');
        showAchievementNotification('Meta de Peso Atingida! ⭐');
    }
    
    saveData();
}

function showAchievementNotification(message) {
    alert(`Conquista Desbloqueada: ${message}`);
}

// ===== MODAIS =====
function setupWeightModal() {
    const modal = document.getElementById('weight-modal');
    const openBtn = document.getElementById('add-weight-btn');
    const closeButtons = modal.querySelectorAll('.modal-close');
    const saveBtn = document.getElementById('save-weight-btn');
    const weightInput = document.getElementById('weight-input');
    const dateInput = document.getElementById('weight-date');
    
    // Definir data de hoje
    dateInput.value = getTodayString();
    
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        weightInput.value = appData.weights.length > 0 ? appData.weights[appData.weights.length - 1].weight : appData.profile.weight;
    });
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    });
    
    saveBtn.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const date = dateInput.value;
        
        if (weight > 0) {
            appData.weights.push({ date, weight });
            appData.weights.sort((a, b) => new Date(a.date) - new Date(b.date));
            saveData();
            checkAchievements();
            renderProgress();
            renderDashboard();
            modal.classList.remove('active');
        }
    });
}

function setupMeasurementsModal() {
    const modal = document.getElementById('measurements-modal');
    const openBtn = document.getElementById('add-measurements-btn');
    const closeButtons = modal.querySelectorAll('.modal-close');
    const saveBtn = document.getElementById('save-measurements-btn');
    const dateInput = document.getElementById('measurements-date');
    
    // Definir data de hoje
    dateInput.value = getTodayString();
    
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    });
    
    saveBtn.addEventListener('click', () => {
        const waist = parseFloat(document.getElementById('waist-input').value);
        const arm = parseFloat(document.getElementById('arm-input').value);
        const leg = parseFloat(document.getElementById('leg-input').value);
        const chest = parseFloat(document.getElementById('chest-input').value);
        const date = dateInput.value;
        
        if (waist || arm || leg || chest) {
            appData.measurements.push({ date, waist, arm, leg, chest });
            appData.measurements.sort((a, b) => new Date(a.date) - new Date(b.date));
            saveData();
            renderProgress();
            modal.classList.remove('active');
        }
    });
}

// ===== CONFIGURAÇÕES =====
function setupSettings() {
    // Carregar valores atuais
    document.getElementById('profile-age').value = appData.profile.age;
    document.getElementById('profile-height').value = appData.profile.height;
    document.getElementById('profile-weight').value = appData.profile.weight;
    document.getElementById('profile-goal-weight').value = appData.profile.goalWeight;
    document.getElementById('training-phase').value = appData.profile.phase;
    document.getElementById('training-frequency').value = appData.profile.frequency;
    
    // Salvar perfil
    document.getElementById('save-profile-btn').addEventListener('click', () => {
        appData.profile.age = parseInt(document.getElementById('profile-age').value);
        appData.profile.height = parseInt(document.getElementById('profile-height').value);
        appData.profile.weight = parseFloat(document.getElementById('profile-weight').value);
        appData.profile.goalWeight = parseFloat(document.getElementById('profile-goal-weight').value);
        
        saveData();
        renderDashboard();
        alert('Perfil atualizado com sucesso!');
    });
    
    // Salvar configurações de treino
    document.getElementById('save-training-btn').addEventListener('click', () => {
        appData.profile.phase = document.getElementById('training-phase').value;
        appData.profile.frequency = parseInt(document.getElementById('training-frequency').value);
        
        saveData();
        alert('Configurações de treino atualizadas!');
    });
    
    // Exportar dados
    document.getElementById('export-data-btn').addEventListener('click', exportData);
    
    // Limpar dados
    document.getElementById('clear-data-btn').addEventListener('click', clearAllData);
}

// ===== BOTÃO MARCAR TREINO =====
function setupWorkoutButton() {
    document.getElementById('mark-workout-btn').addEventListener('click', markWorkout);
    
    const changeWorkoutBtn = document.getElementById('change-workout-btn');
    if (changeWorkoutBtn) {
        changeWorkoutBtn.addEventListener('click', () => {
            // Funcionalidade futura para mudar treino manualmente
            alert('Funcionalidade em desenvolvimento');
        });
    }
}

// ===== INICIALIZAÇÃO =====
function init() {
    // Mostrar loading
    const loadingScreen = document.getElementById('loading-screen');
    
    // Carregar dados
    loadData();
    
    // Setup
    setupNavigation();
    setupWaterControls();
    setupFoodModal();
    setupWeightModal();
    setupMeasurementsModal();
    setupSettings();
    setupWorkoutButton();
    setupFirebaseModal();
    setupCustomFoods();
    
    // Renderizar dashboard inicial
    renderDashboard();
    
    // Esconder loading
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500);
    
    // Verificar alerta de inatividade (3+ dias sem treinar)
    checkInactivityAlert();
    
    // Atualizar status de sincronização
    if (syncEnabled) {
        updateSyncStatus('✅ Sincronização ativa', '#28a745');
    } else {
        updateSyncStatus('⚙️ Configurar sincronização', '#6c757d');
    }
}

function checkInactivityAlert() {
    const lastWorkout = appData.workouts.filter(w => w.completed).pop();
    
    if (lastWorkout) {
        const lastDate = new Date(lastWorkout.date);
        const today = new Date();
        const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff >= 3) {
            setTimeout(() => {
                alert(`Você está há ${daysDiff} dias sem treinar! Que tal voltar hoje? 💪`);
            }, 1000);
        }
    }
}

// ===== FIREBASE SYNC =====
function initFirebase() {
    if (!appData.firebaseConfig) return;
    
    try {
        const config = {
            apiKey: appData.firebaseConfig.apiKey,
            databaseURL: appData.firebaseConfig.databaseURL,
            projectId: appData.firebaseConfig.projectId
        };
        
        firebase.initializeApp(config);
        firebaseDb = firebase.database();
        syncEnabled = true;
        
        updateSyncStatus('✅ Sincronização ativa', '#28a745');
        
        // Escutar mudanças do Firebase
        listenToFirebaseChanges();
        
    } catch (error) {
        console.error('Erro ao inicializar Firebase:', error);
        updateSyncStatus('❌ Erro na sincronização', '#dc3545');
        syncEnabled = false;
    }
}

function syncToFirebase() {
    if (!firebaseDb) return;
    
    try {
        const userId = 'user_main'; // Pode ser melhorado com autenticação
        firebaseDb.ref(`fittracker/${userId}`).set(appData);
        updateSyncStatus('✅ Dados sincronizados', '#28a745');
    } catch (error) {
        console.error('Erro ao sincronizar:', error);
        updateSyncStatus('⚠️ Erro ao sincronizar', '#ffc107');
    }
}

function listenToFirebaseChanges() {
    if (!firebaseDb) return;
    
    const userId = 'user_main';
    firebaseDb.ref(`fittracker/${userId}`).on('value', (snapshot) => {
        const data = snapshot.val();
        if (data && JSON.stringify(data) !== JSON.stringify(appData)) {
            appData = data;
            customFoods = appData.customFoods || {};
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
            
            // Atualizar interface
            const currentSection = document.querySelector('.section.active');
            if (currentSection) {
                const sectionId = currentSection.id.replace('-section', '');
                if (sectionId === 'dashboard') renderDashboard();
                else if (sectionId === 'nutrition') renderNutrition();
                else if (sectionId === 'progress') renderProgress();
            }
        }
    });
}

function updateSyncStatus(text, color) {
    const indicator = document.getElementById('sync-indicator');
    const statusText = document.getElementById('sync-text');
    
    if (statusText) statusText.textContent = text;
    if (indicator) indicator.style.color = color;
}

function setupFirebaseModal() {
    const modal = document.getElementById('firebase-modal');
    const openBtn = document.getElementById('setup-sync-btn');
    const closeButtons = modal.querySelectorAll('.modal-close');
    const saveBtn = document.getElementById('save-firebase-config-btn');
    
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        
        // Preencher se já tiver configuração
        if (appData.firebaseConfig) {
            document.getElementById('firebase-api-key').value = appData.firebaseConfig.apiKey || '';
            document.getElementById('firebase-db-url').value = appData.firebaseConfig.databaseURL || '';
            document.getElementById('firebase-project-id').value = appData.firebaseConfig.projectId || '';
        }
    });
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    });
    
    saveBtn.addEventListener('click', () => {
        const apiKey = document.getElementById('firebase-api-key').value.trim();
        const dbUrl = document.getElementById('firebase-db-url').value.trim();
        const projectId = document.getElementById('firebase-project-id').value.trim();
        
        if (!apiKey || !dbUrl || !projectId) {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        appData.firebaseConfig = {
            apiKey: apiKey,
            databaseURL: dbUrl,
            projectId: projectId
        };
        
        saveData();
        modal.classList.remove('active');
        
        // Inicializar Firebase
        initFirebase();
        
        alert('✅ Sincronização configurada com sucesso! Seus dados agora estão sendo salvos na nuvem.');
    });
}

// ===== ALIMENTOS CUSTOMIZADOS =====
function getAllFoods() {
    return { ...FOOD_DATABASE, ...customFoods };
}

function setupCustomFoods() {
    const addBtn = document.getElementById('add-custom-food-btn');
    
    addBtn.addEventListener('click', addCustomFood);
    renderCustomFoodsList();
}

function addCustomFood() {
    const name = document.getElementById('custom-food-name').value.trim();
    const calories = parseFloat(document.getElementById('custom-food-calories').value);
    const unitsInput = document.getElementById('custom-food-units').value.trim();
    
    if (!name || !calories || !unitsInput) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    const units = unitsInput.split(',').map(u => u.trim());
    
    // Criar ID único
    const foodId = 'custom_' + name.toLowerCase().replace(/\s+/g, '_');
    
    // Calcular calorias por unidade (primeira unidade = valor base)
    const unitCalories = {};
    units.forEach((unit, index) => {
        if (index === 0) {
            unitCalories[unit] = calories;
        } else {
            // Para outras unidades, usar proporção (simplificado)
            unitCalories[unit] = calories / 100; // assumir que outras são por grama/ml
        }
    });
    
    customFoods[foodId] = {
        name: name,
        calories: calories,
        units: units,
        unitCalories: unitCalories,
        custom: true
    };
    
    appData.customFoods = customFoods;
    saveData();
    
    // Limpar campos
    document.getElementById('custom-food-name').value = '';
    document.getElementById('custom-food-calories').value = '';
    document.getElementById('custom-food-units').value = '';
    
    renderCustomFoodsList();
    alert('✅ Alimento adicionado com sucesso!');
}

function renderCustomFoodsList() {
    const container = document.getElementById('custom-foods-list');
    
    const customFoodsList = Object.entries(customFoods);
    
    if (customFoodsList.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); font-size: 14px;">Nenhum alimento personalizado adicionado ainda.</p>';
        return;
    }
    
    container.innerHTML = customFoodsList.map(([id, food]) => `
        <div class="food-item" style="margin-bottom: 8px;">
            <div>
                <div class="food-name">${food.name}</div>
                <div style="font-size: 12px; color: var(--text-secondary);">
                    ${food.calories} kcal • ${food.units.join(', ')}
                </div>
            </div>
            <button class="remove-food" onclick="removeCustomFood('${id}')">×</button>
        </div>
    `).join('');
}

function removeCustomFood(foodId) {
    if (confirm('Remover este alimento?')) {
        delete customFoods[foodId];
        appData.customFoods = customFoods;
        saveData();
        renderCustomFoodsList();
    }
}

// Atualizar função para popular select de alimentos
function populateFoodSelect() {
    const foodSelect = document.getElementById('food-select');
    const allFoods = getAllFoods();
    
    const sortedFoods = Object.entries(allFoods).sort((a, b) => {
        // Colocar customizados no topo
        if (a[1].custom && !b[1].custom) return -1;
        if (!a[1].custom && b[1].custom) return 1;
        return a[1].name.localeCompare(b[1].name);
    });
    
    foodSelect.innerHTML = sortedFoods.map(([key, food]) => {
        const label = food.custom ? `⭐ ${food.name}` : food.name;
        return `<option value="${key}">${label}</option>`;
    }).join('');
}

function checkInactivityAlert() {
    const lastWorkout = appData.workouts.filter(w => w.completed).pop();
    
    if (lastWorkout) {
        const lastDate = new Date(lastWorkout.date);
        const today = new Date();
        const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff >= 3) {
            setTimeout(() => {
                alert(`Você está há ${daysDiff} dias sem treinar! Que tal voltar hoje? 💪`);
            }, 1000);
        }
    }
}

// Iniciar aplicação quando DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Service Worker para PWA (futuro)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.registerServiceWorker('/sw.js');
    });
}
