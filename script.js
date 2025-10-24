
function getBMICategory(bmi){
    if (bmi < 18.5){
        return "underweight";
    }else if (bmi < 24.9 ){
         return "healthy";
    }
    else if (bmi < 29.9){
        return "Overweight";
    }     
    else {
        return "obese";
    }

}

document.getElementById('calculateBtn').addEventListener('click', () =>{
    const weight = parseInt(document.getElementById('weight').value);
    console.log(weight);
    const height = parseInt(document.getElementById('height').value);
    console.log(height);
    if (height <= 0 || weight <= 0 || !(Number.isFinite(height) || Number.isInteger(height)) || !(Number.isFinite(weight) || Number.isInteger(weight))){
        document.getElementById("result").innerText = "Please enter a positive number";
        return
    }
    const bmi = weight / (height / 100 * height / 100);
    console.log(bmi.toFixed(1));
    document.getElementById("result").innerText = "Your BMI is" + bmi.toFixed(1);
    const category = getBMICategory(bmi);
    document.getElementById("result").innerText += " You are " +  category;
})
