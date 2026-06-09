//############ Object in javaScript ################
// Object :-- The collection or group of similar thing but value refrance with name.
//  Object aik jasi chezo ka group hota kha.OR Similar chezo kai group or collection hota kha. Joo value refrance by name hota. joo hamri lya samjna or parhna asan hota kha.

let student = {
    id :   1,
    name:'Muzmail Shah',
    address : 'Charsadda',
    contact : '01234567'


}

console.log(student);

/* ######## Operation of Object #########
    1 Access properties, 
    Two types access properties
        - one by one 
        - loop through all object
    2 Update properties
    3 Delete properties
    4 Add properties */

    console.log(student.address); // One by one 
    console.log(student.contact);

    student.village="Musa kali"; // Add new properties in objec Syntax
    student.Education="BS(IT)";

    student.contact = "03481901987" // Update the in object Syntax
    console.log(student)

    delete student.id;           // Delete in Object Syntax
    console.log(student)

    // Looping and Object Properties
//##########  For in loop ####### type no 2

for(key in student){
    // console.log(key)
    console.log(`${key} :-- ${student[key]}`);
}

// for(key in student) // means key in Object name
//   {
//     if(key != "contact"){ // Matlab jab Contact ahh jai thoo ye na chale
//         console.log(`${key} :-- ${student[key]}`);
//     }

//   }