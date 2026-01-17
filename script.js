function calculateBMI() {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;

  if (height === "" || weight === "") {
    alert("Please enter height and weight");
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  document.getElementById("bmiResult").innerText = "BMI: " + bmi;

  let status = "";

  if (bmi < 18.5)
    status = "Underweight";
  else if (bmi < 25)
    status = "Normal";
  else if (bmi < 30)
    status = "Overweight";
  else
    status = "Obese";

  document.getElementById("bmiStatus").innerText = "Status: " + status;
}
