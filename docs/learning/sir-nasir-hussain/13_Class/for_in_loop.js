// let student ={
//     name :'khan',
//     sibling:['umar khan','wali khan'],
//     address:{city:'charsadda',street:37},
//     age:23,
//     gender:'Male'
// }

// for (key in student){
//     //Agar hum na spacific key lagani kha too logical condition lagi ge.
//     if(key == "gender" || key == "age"){ 
//         console.log(`This is:-- ${key}, and values:-- ${student.key} `)
//     }
//     console.log(`The key is:-- ${key}, and values:-- ${student[key]} `)
//     // key ko access karn kha. to ye syntax hoga.
// }
// console.log(student.sibling[1]);// array access karni kaly index syntax
// console.log(student.address.city);// object hum . sa access karsati kha.
//==================== Constractor object
function student(name,gender,age,address){
    this.name=name;
    this.gender=gender;
    this.age =age;
    this.address=address;
}

let f_student = new student('Ali khan','male',23,'charsadda');
console.log(f_student)