
// for(let a=1; a<=10; a++){
//     console.log(`This is a Simple Loop Demo:-- ${a}`);
// }
//################# Loop in Array #########################

let myarray=['ishaq','Abbas','Musa','Amar','Sahil','Junaid','Saad','Jebran']

for(let i=0; i<myarray.length; i++){
    // if(myarray[i].startsWith('a') ||myarray[i].startsWith('A')){
    //             //endWith                       endwith also use for finding last letter
                if(myarray[i].endsWith('r') || myarray[i].endsWith('R')){
        console.log(`${i} Invaited in Cermoney:-- ${myarray[i]}`)
    }
    else{
        console.log(`${i} Not Invaited in Cermoney:-- ${myarray[i]}`)
    }
}