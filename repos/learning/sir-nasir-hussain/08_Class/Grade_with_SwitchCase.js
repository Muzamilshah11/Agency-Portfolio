// const Input_Grade= prompt('Enter your Grade: ').toLowerCase();
// switch(Input_Grade){
//     case '90':
//         alert(`Your Grade is A+`)
//         break;
//     case '80':
//             alert(`Your Grade is A`)
//             break;    
//     case '70':
//                 alert(`Your Grade is B`)
//                 break;
//     case '60':
//                     alert(`Your Grade is c`)
//                     break;
//     case '50':
//                         alert(`Your Grade is d`)
//                         break;
//     default: // Yeh Else ka kam karta kha.
//         alert(`Enter the Valid Grade: Try Again!`)
    
// }

// 2nd way to write with Logical Operater

const Input_Grade= prompt('Enter your  Out of 100: ').toLowerCase();
switch (true) {
    case Input_Grade >=90 && Input_Grade<=100:
        alert(`Your Grade is A+`)
        break;
        
    case Input_Grade >=80 && Input_Grade<=89:
        alert(`Your Grade is A`)
        break;
    case Input_Grade >=70 && Input_Grade<=79:
        alert(`Your Grade is B`)
        break;
    case Input_Grade >=60 && Input_Grade<=69 :
        alert(`Your Grade is C`)
        break;
    case Input_Grade >=50 && Input_Grade<=59:
        alert(`Your Grade is D`)
        break;
    case Input_Grade <=49:
        alert("Sorry You Are Fail! Don't Worry Try Again!")
        break;

    default:
        alert(`Ooopss.. Enter the Valid Value Plz!`)
        break;
}