// patient dekaoo meghi jis me flu kho. Data hamari pass Million me kha.
// Tooo kya karna Chai? lets start

let patient1={id:'1', Doc_name:'ali', ward:'genral', contact :'0302', disease:'flu',age:'45'}
let patient2={id:'2', Doc_name:'ali', ward:'genral', contact :'0303', disease:'',age:'50'}
let patient3={id:'3', Doc_name:'ali', ward:'genral', contact :'0304', disease:'cancer',age:'35'}
let patient133={id:'4', Doc_name:'ali', ward:'genral', contact :'0302', disease:'cancer',age:'45'}
let patient132={id:'5', Doc_name:'ali', ward:'genral', contact :'0302', disease:'flu',age:'15'}
let patient11={id:'136', Doc_name:'ali', ward:'genral', contact :'0302', disease:'cancer',age:'45'}
let patient1000={id:'123', Doc_name:'ali', ward:'genral', contact :'0302', disease:'flu',age:'25'}

const patient_total_list=[patient1,patient2,patient3,patient133,patient132,patient11,patient11,patient1000]

// console.log(patient_total_list);

// Using for in Loop 
// for(key in patient_total_list){
//     console.log(`${key} :-- ${patient_total_list[key]}`)
// }

//  Yeh iss ko direct access nahi karta iss lya ham pahle simple for loop lagaye gi.
// for(a=0; a<=patient_total_list.length; a++){
//     console.log(patient_total_list[a])
// }

for(a=0; a<=patient_total_list.length; a++){

    for(key in patient_total_list[a]){

        if(key == 'disease'){

            if(patient_total_list[a][key]=='flu'){
                console.log(`This is the  Person id's that hava in Flu Disease id No:--  ${patient_total_list[a]['id']}`)
            }
        }
    
    }
}
