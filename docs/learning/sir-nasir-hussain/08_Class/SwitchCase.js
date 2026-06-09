// const days_of_Week=prompt('Enter The Day Of Week! Plz')
// // Now using switch Case:
// switch (days_of_Week) {
//     case 'monday':
//         alert(`Today is Class Day!`)
//         break;
      
//     case 'tuesday':
//                 alert(`Today Home Work Day!`)
//                 break;
//     case 'wednesday':
//                 alert(`Today Bazar Day!`)
//                 break;
//     case 'thueday':
//                 alert(`Today Haf Day!`)
//                 break;
//     case 'friday':
//                 alert(`Today Masjid Day!`)
//                 break;
//     case 'sturaday':
//                 alert(`Today is Cricket Day`)
//                 break;
//     case 'sunday':
//                 alert(`Today is Free Day`)
//                     break;  

//     default:
//         alert(`Enter the Valid Day.Try Again!`)
//         break;
// }



//2nd Way to Use

const days_of_Week=prompt('Enter The Day Of Week! Plz')
// Now using switch Case:
switch (true) {
    case days_of_Week == 'monday' || days_of_Week == 'mon':
        alert(`Today is Class Day!`)
        break;
      
    case days_of_Week == 'thusday' || days_of_Week == 'thus':
                alert(`Today Home Work Day!`)
                break;
    case days_of_Week == 'wednesday' || days_of_Week == 'wednes':
                alert(`Today Bazar Day!`)
                break;
    case  days_of_Week == 'thurday' || days_of_Week == 'thurday':
                alert(`Today Haf Day!`)
                break;
    case days_of_Week == 'friday' || days_of_Week == 'fri':
                alert(`Today Masjid Day!`)
                break;
    case days_of_Week == 'saturday' || days_of_Week == 'satur':
                alert(`Today is Cricket Day`)
                break;
    case days_of_Week == 'sunday' || days_of_Week == 'sun':
                alert(`Today is Free Day`)
                    break;  
    default:
        alert(`Enter the Valid Day.Try Again!`)
        break;
}

