const caloriesPer100g = {
  rice: { name:"Rice", cal: 130, ideas: "Best served with grilled vegetables or grilled protein." },
  chicken: { name: "Chicken", cal: 165, ideas: "Delicious grilled with salad or rice." },
  potato: { name: "Potato", cal: 77, ideas: "Enjoy it boiled or baked with thyme and olive oil" }
};

function calculateCalories() {
  const food = document.getElementById("food").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("result");

  if (isNaN(weight) || weight <= 0) {
    result.textContent = "Please enter the correct weight";
    result.classList.add("show");
    return;
  }

  const item = caloriesPer100g[food];
  const totalCal = ((item.cal * weight) / 100).toFixed(2);
  result.innerHTML = `
     ${weight} g ${item.name} Contains <strong>${totalCal}</strong> Calorie <br>
     Healthy Recipe: ${item.ideas}
  `;
  result.classList.add("show");
}