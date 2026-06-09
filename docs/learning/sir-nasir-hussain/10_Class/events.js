function mycodeview(){
alert("Hello i am a response of an event!")
}

// ############# To Add the value ###########
function add() { 
    let input1 = prompt("Enter the first value for adding");
    let input2 = prompt("Enter the second value ");
    let result = `${input1+input2}`;
    alert(`You Answer of adding value ${input1} and ${input2} is:-- ${result}`)
    return
}

// ############# To Subtract the value ###########
function sub() {
    let input1 = prompt("Enter the first value for subtration");
    let input2 = prompt("Enter the second value");
    let result = input1 - input2;
    alert(`You Answer of Subtraction value ${input1} and ${input2} is:-- ${result}`)




}

// ############# To Multiflication the value ###########
function mult() {
    let input1 = prompt("Enter the first value for Multiflication");
    let input2 = prompt("Enter the second value");
    let result = input1 * input2;
    alert(`You Answer of Multiflication value${input1} and ${input2} is:-- ${result}`)

}

// ############# To Add the value ###########
function div() {
    let input1 = prompt("Enter the first value for divition");
    let input2 = prompt("Enter the second value");
    let result = input1 / input2;
    alert(`You Answer of Dividion value ${input1} and ${input2} is:-- ${result}`)

}
// var ==> global Scope
// let ==> bracket Scope
// const ==> security scope
function reminder(){
    var inputvalue1= prompt("Enter the Value for Reminder Operation")
    var inputvalue2= prompt("Enter the Value for Reminder Operation") 
    var output = inputvalue1 % inputvalue2;
    alert(`The answer of reminder value1 ${inputvalue1} and value2 is:-- ${inputvalue2} is:-- ${output}`)
    
}

// ############# To Add something in Array ###########
// let arr=[1,2,3,4,5,6,7,8]
function findsum(arr) {
    // let arr=[]
    // let sum = prompt(`Enter the value that's adding in array`)
    let sum = 0;
    for(a=0;a<arr.length;a++){
        sum +=arr[a];
    }
    document.write(`The sum of the array ${arr} is:--  ${sum} `)
}