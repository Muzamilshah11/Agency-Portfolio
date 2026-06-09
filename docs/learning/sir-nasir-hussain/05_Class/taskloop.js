//#############  Array aur Loop ka Task Parform karni kha  ###########
// Create a username array that take input value
// and add 5 usernames in array
// Before adding make sure the username is a valid or not
// validity cheacking
// Username  must be morethen 5 and less than 20 character


// ################## Stating the Project ###################
// Step 1:-- Create and empty Array : Username
// Step 2:-- Run a for loop five times ## Using For loop that's run 5 time
// Step 3:-- inside for loop put chek for validty 
// Step 4:-- NO one Select Admin name for Own Chosse ## Using Condition
// Step 5:-- Username  must be morethen 5 and less than 20 character #Cond
// Step 6:-- If valid then add username in username array
// Step 7:-- Console the Username Array

let namelist = [];

for (let a = 0; a <= 5; a++) {
    let inputValue = prompt(`Create User Name:`).toUpperCase();

    if (inputValue !== 'ADMIN') {
        if (inputValue.length > 5 && inputValue.length < 20) {
            if (namelist.includes(inputValue)) {
                alert("Already in the list");
            } else {
                alert(`Congratulations! UserName Mr. ${inputValue} is Created Successfully!`);
                namelist.push(inputValue);
                console.log(namelist);
            }
        } else {
            alert("Length issue");
        }
    } else {
        alert("You can't use 'ADMIN'! Please select another UserName.");
        continue;
    }
}
