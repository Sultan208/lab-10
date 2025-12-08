import { calcDamage } from "./math.js";
import { formatResult } from "./formatter.js";

const weaponInput = document.getElementById("weaponInput");
const damageInput = document.getElementById("damageInput");
const multiplierInput = document.getElementById("multiplierInput");
const result = document.getElementById("result");

document.getElementById("calcBtn").addEventListener("click", () => {
  const weapon = weaponInput.value.trim();
  const baseDamage = Number(damageInput.value);
  const multiplier = Number(multiplierInput.value);

  if (!weapon || baseDamage <= 0 || multiplier <= 0) {
    result.innerHTML = "❗ Заполните все поля корректно";
    return;
  }

  const finalDamage = calcDamage(baseDamage, multiplier);
  result.innerHTML = formatResult(weapon, finalDamage);
});
