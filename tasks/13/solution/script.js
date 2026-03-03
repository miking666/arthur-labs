/*
 * Персонаж: Кот-хакер
 * Описание: Элитный хакер в кошачьем теле. Взламывает серверы лапой.
 * Статы: вода/еда/энергия (0..100)
 *
 * Усложнения:
 *   A — конфиг персонажа
 *   B — лог событий (10 последних)
 *   C — пауза/продолжить
 *   D — условия-эффекты
 *   E — защита от действий после смерти
 */

// Усложнение A: конфиг персонажа
const CAT_HACKER = {
  name: "Кот-хакер",
  stats:   { water: 100, food: 100, energy: 100 },
  decay:   { water: 8,   food: 7,   energy: 6   },
  actions: { drink: 15,  eat: 12,   rest: 10    }
};

// ─── Фабрика персонажа (замыкание) ───────────────────────────────────────────
function createCharacter(config) {
  // Приватное состояние — только внутри фабрики
  let water  = config.stats.water;
  let food   = config.stats.food;
  let energy = config.stats.energy;
  let _isDead = false;
  // Усложнение B: лог (хранится в замыкании)
  let _log = [];

  const clamp = (v) => Math.min(100, Math.max(0, v));

  const addLog = (msg) => {
    _log.unshift(msg);                    // новые — в начало
    if (_log.length > 10) _log.pop();    // макс 10
  };

  return {
    getWater:  () => water,
    getFood:   () => food,
    getEnergy: () => energy,

    // Усложнение E: защита — после смерти методы не меняют состояние
    drink() { if (!_isDead) water  = clamp(water  + config.actions.drink); },
    eat()   { if (!_isDead) food   = clamp(food   + config.actions.eat);   },
    rest()  { if (!_isDead) energy = clamp(energy + config.actions.rest);  },

    // Усложнение D: условия-эффекты в tick
    tick() {
      let dWater  = config.decay.water;
      let dFood   = config.decay.food;
      let dEnergy = config.decay.energy;

      if (water < 20) dEnergy *= 2; // мало воды  → энергия тает вдвое
      if (food  < 20) dWater  *= 2; // мало еды   → вода тает вдвое

      water  = clamp(water  - dWater);
      food   = clamp(food   - dFood);
      energy = clamp(energy - dEnergy);
    },

    getLog:  () => [..._log],
    addLog,
    isDead:  () => _isDead,
    kill:    () => { _isDead = true; }
  };
}

// ─── DOM-логика ───────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const char = createCharacter(CAT_HACKER);

  const elWater    = document.querySelector("#water  .count");
  const elFood     = document.querySelector("#food   .count");
  const elEnergy   = document.querySelector("#energy .count");
  const elLog      = document.getElementById("log");
  const elAlert    = document.querySelector(".alert");
  const btnDrink   = document.getElementById("drink");
  const btnEat     = document.getElementById("eat");
  const btnRest    = document.getElementById("rest");
  const btnPause   = document.getElementById("pause");
  const allActions = document.querySelectorAll(".action");

  // Усложнение B: рендер лога в DOM (безопасный способ через textContent)
  function renderLog() {
    const items = char.getLog().map((msg) => {
      const li = document.createElement("li");
      li.textContent = msg;
      return li;
    });
    elLog.replaceChildren(...items);
  }

  // Обновление статов в UI
  function updateUI() {
    const set = (el, val) => {
      el.textContent = val;
      el.style.color = val <= 30 ? "#f85149" : "#e6edf3";
    };
    set(elWater,  char.getWater());
    set(elFood,   char.getFood());
    set(elEnergy, char.getEnergy());
  }

  // Обработка смерти
  function handleDeath() {
    char.kill();
    clearInterval(timerId);
    timerId = null;
    elAlert.style.display = "block";
    allActions.forEach((btn) => (btn.disabled = true));
    char.addLog("умер!");
    renderLog();
    setTimeout(() => {
      if (confirm("Начать заново?")) location.reload();
    }, 500);
  }

  // Один тик — вызывается каждые 2 сек
  function doTick() {
    char.tick();
    char.addLog(
      `тик: -${CAT_HACKER.decay.water} воды, -${CAT_HACKER.decay.food} еды, -${CAT_HACKER.decay.energy} энергии`
    );
    updateUI();
    renderLog();
    if (char.getWater() === 0 || char.getFood() === 0 || char.getEnergy() === 0) {
      handleDeath();
    }
  }

  let timerId = setInterval(doTick, 2000);

  // Кнопка «Выпить»
  btnDrink.addEventListener("click", () => {
    char.drink();
    char.addLog(`+${CAT_HACKER.actions.drink} воды`);
    updateUI();
    renderLog();
  });

  // Кнопка «Поесть»
  btnEat.addEventListener("click", () => {
    char.eat();
    char.addLog(`+${CAT_HACKER.actions.eat} еды`);
    updateUI();
    renderLog();
  });

  // Кнопка «Отдохнуть»
  btnRest.addEventListener("click", () => {
    char.rest();
    char.addLog(`+${CAT_HACKER.actions.rest} энергии`);
    updateUI();
    renderLog();
  });

  // Усложнение C: Пауза / Продолжить
  btnPause.addEventListener("click", () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
      btnPause.textContent = "Продолжить";
    } else {
      timerId = setInterval(doTick, 2000);
      btnPause.textContent = "Пауза";
    }
  });

  // Первичная отрисовка
  updateUI();
  renderLog();
});
