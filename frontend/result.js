window.onload = function () {
  // ✅ Get values from localStorage and convert to numbers
  const bmi = parseFloat(localStorage.getItem("bmi"));
  const bmr = parseFloat(localStorage.getItem("bmr"));

  // ✅ Safeguard if values are missing
  if (!bmi || !bmr) {
    document.getElementById("bmi").innerText = "BMI: Not available";
    document.getElementById("bmr").innerText = "BMR: Not available";
    return;
  }

  // ✅ Show BMI and BMR values
  document.getElementById("bmi").innerText = `BMI: ${bmi.toFixed(2)}`;
  document.getElementById("bmr").innerText = `BMR: ${bmr.toFixed(2)} cal/day`;

  // ✅ BMI categories
  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";

  document.getElementById("bmiCategory").innerText = `Category: ${category}`;

  // ✅ Diet plan
  const diet = {
    Underweight: ["Oats & Milk", "Eggs with Toast", "Vegetable Soup"],
    Normal: ["Brown Rice", "Grilled Chicken", "Salad"],
    Overweight: ["Fruits", "Vegetable Salad", "Green Tea"],
    Obese: ["Sprouts", "Soup", "Low-calorie Salad"]
  };

  // ✅ Exercise plan
  const exercises = {
    Underweight: ["Push-ups", "Squats", "Jumping Jacks"],
    Normal: ["Jogging", "Cycling", "Swimming"],
    Overweight: ["Walking", "Light Yoga", "Stretching"],
    Obese: ["Breathing Exercises", "Chair Yoga", "Slow Walking"]
  };

  // ✅ Yoga plan
  const yoga = {
    Underweight: ["Tadasana", "Bhujangasana", "Vrikshasana"],
    Normal: ["Surya Namaskar", "Trikonasana", "Shavasana"],
    Overweight: ["Balasana", "Setu Bandhasana", "Ardha Matsyendrasana"],
    Obese: ["Pranayama", "Tadasana", "Baddha Konasana"]
  };

  // ✅ Insert into HTML
  document.getElementById("dietSection").innerHTML =
    `<h3>Diet Plan</h3><ul>${diet[category].map(item => `<li>${item}</li>`).join("")}</ul>`;

  document.getElementById("exerciseSection").innerHTML =
    `<h3>Exercises</h3><ul>${exercises[category].map(item => `<li>${item}</li>`).join("")}</ul>`;

  document.getElementById("yogaSection").innerHTML =
    `<h3>Yoga Poses</h3><ul>${yoga[category].map(item => `<li>${item}</li>`).join("")}</ul>`;
};
