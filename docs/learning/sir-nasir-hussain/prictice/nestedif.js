// ## Question About Sir Nasir Shab ###### Can we Call Array element's
// List of millon name's can we access the list of name
// Reqired_name = shah  
// Reqired_city = charsadda
// reqired_village = musakali
// let invited_person =[
//     'Muzamil Shah',
//     'Shahin Shah',
//     'jamal Khan ',
//     'Salman khan',
//     'Sabir Ali',
//     'Iltaf khan'
// ]
// invited_person = d;
// document.write(d)

let a = prompt(`Please Enter Your Name:--- `)

if(a == 'shah' && a == 'Shah' && a == 'SHAH'  ){
   let b = prompt(`Please Enter your City:--- `)

   if(b == 'charsadda' && b == 'Charsadda' && b == 'CHARSADDA'){
    let c = prompt(`Please Enter your Village:--- `)

    if(c == `musa kali` && c == 'Musa kali' && c == 'MUSA KALI')   {
        alert(`You Are Invited for this Cermoney`)
    }
    else{
        alert(`Shitt.. You are NOT Invit for this Cermoney`)
    }
}
else{
    alert('Ooppss.. Your City NOT Correct ')
   }


}
else{
alert(`Sorry Your Name is NOT Correct!`)
}