// Array? :-- The collection or data is called Array.Or the Multifule Data in a One variable is called Array.
let students =['khan','Ali','Shah','gul','Kaleemkhan']
//  index_No    0       1      2    3       4 Thats called indexing.
 let old_student=[
    'wali jan', 'kamal khan', 'irfan shah'
]
// console.log(students)// Catch the hole Array
// console.log(students[1])
// console.log(students[2])
// console.log(students[4])
// console.log(students[0].length)
 console.log(students.concat(old_student))

//     // concat is used for Concatinate the old or new data

//     students.push('ikram khan','Abdullah','Talha', 'ShakirUllah')
//     console.log(students) // not working
    
    students.pop()
    console.log(students)
    // pop:-- Delete the lsat index in Array;
    //shift:-- Delete the first index in Array;
    students.shift()
    console.log(students)

   
    //unshit:-- Adding the Value in array in starting point 
   students.unshift('Bahar Ali','Ghafar Ali')
   console.log(students)
   console.log(students)

   //adding value Between in Array as You want with splice()
  students.splice(3,0 ,"Saqib ali","4","Ahmad jan")
  console.log(students)
    // console.log(students.splice(1,1,"Saqib ali","4","Ahmad jan"))
    //       starting point |delete or not | then value

students.slice(2) // not slice working    
console.log(students)

//     console.log(students)
//     students.slice()
//The slice() method returns selected elements in an array, as a new array.
// The slice() method selects from a given start, up to a (not inclusive) given end.
// The slice() method does not change the original array.

// let txt = prompt("Enter Your Text ");
// alert(`The text you provided has ${txt.length}characters 
// The text you provide here ${txt.split(" ").length} words`)
     
    


