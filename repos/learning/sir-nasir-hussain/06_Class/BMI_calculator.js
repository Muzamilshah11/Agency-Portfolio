// first step to create a funtion
// then INput value for User in KG, and ft

function bmi_calculator(weight,height){
    bmi_result = weight/(height**2)

    if(bmi_result<=18.4){
        alert(`You are Under_Weight! Because the total Weight is :- ${bmi_result}`)
    }
    else if(bmi_result<=24.9){
        alert(`You are Normal! Because the total Weight is :- ${bmi_result}`)
    }
    else if(bmi_result<=39.9){
        alert(`You are Over_Weight! Because the total Weight is :- ${bmi_result}`)
    }
    else {
        alert(`You are Obese! Because the total Weight is :- ${bmi_result}`)
    }

    return bmi_result
}

let weight_in_kg = parseFloat(prompt(`Enter Your Weight is KG :`))
let height_in_ft = parseFloat(prompt(`Enter the Height in feet :`))/3.3
 // 1 meter ma 3.3 feet hota kha. Iss lya hum divide karti kha. 
 // ft sa meter mai jani ka lya Hamesha Divide karna Parta kha.
 // exp Gram sa KiloGram ma jayi ka lya, 
// OR meter sa Kilometer ma jani ka   ly Hamisha Divide karna parta kha.

console.log(bmi_calculator(weight_in_kg,height_in_ft))
