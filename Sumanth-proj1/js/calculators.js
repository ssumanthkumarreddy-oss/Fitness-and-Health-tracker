/* =========================================
   CALCULATORS.JS: BMI & Logic
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- BMI Calculator ---
    const bmiForm = document.getElementById('bmi-form');
    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const weight = parseFloat(document.getElementById('bmi-weight').value);
            const heightCm = parseFloat(document.getElementById('bmi-height').value);
            
            if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
                return;
            }
            
            const heightM = heightCm / 100;
            const bmi = (weight / (heightM * heightM)).toFixed(1);
            
            let category = '';
            let color = '';
            
            if (bmi < 18.5) {
                category = 'Underweight';
                color = '#f59e0b'; // Amber
            } else if (bmi >= 18.5 && bmi < 24.9) {
                category = 'Normal weight';
                color = 'var(--accent-primary)'; // Green
            } else if (bmi >= 25 && bmi < 29.9) {
                category = 'Overweight';
                color = '#f59e0b'; // Amber
            } else {
                category = 'Obese';
                color = 'var(--error-color)'; // Red
            }
            
            const resultDiv = document.getElementById('bmi-result');
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = `Your BMI is <span style="color:${color}; font-size:1.5rem;">${bmi}</span> (${category})`;
        });
    }

});
