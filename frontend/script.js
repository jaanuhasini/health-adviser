function calculateBMI(weight, height) {
  return (weight / ((height / 100) ** 2)).toFixed(2);
}

function calculateBMR(weight, height, age, gender) {
  if (gender === "male") {
    return (10 * weight + 6.25 * height - 5 * age + 5).toFixed(2);
  } else {
    return (10 * weight + 6.25 * height - 5 * age - 161).toFixed(2);
  }
}

document.getElementById('healthForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const age = parseInt(document.getElementById('age').value);
  const gender = document.getElementById('gender').value;
  const height = parseInt(document.getElementById('height').value);
  const weight = parseInt(document.getElementById('weight').value);

  const bmi = calculateBMI(weight, height);
  const bmr = calculateBMR(weight, height, age, gender);

  localStorage.setItem("bmi", bmi);
  localStorage.setItem("bmr", bmr);

  window.location.href = "result.html";
});