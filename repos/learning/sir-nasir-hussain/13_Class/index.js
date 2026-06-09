
//========================= Object Constracter ============

function person_detail(name,age,gender,cnic){
    this.personname = name, // this.mai hum kohi b name reffer karsakti kha.
    this.age =age,
    this.gender= gender,
    this.yournic = cnic

}

let entry1= new person_detail('khan',35,'Male',17101-6903205-2 )
var entry2= new person_detail('walijan',55,'Male', 17101-78374-0)
// console.log(entry1.person_detail()); given me error
console.log(entry2);

// for(key in p1){
//     console.log(key , pi[key])
// }                       given me error also
console.log(entry1);


//============ Constracter using control discount rate ==============

// function calAnnual(name,price,space,transfer,pages,discount_mounts){
//     this.name=name,
//     this.price=price,
//     this.space=space,
//     this.transfer=transfer,
//     this.pages=pages,
//     this.discount_mounts=discount_mounts

//  this.calAnnual = function () {
//     var bestprice= this.price;
//     var curDate= new Date();
//     var curmonth= curDate.getMonth()+1;

 
//  for (i=0;i<this.discount_mounts.lenght; i++)
//  {
//     if(this.discount_mounts[i] === curDate)
//     {
//         bestprice = this.price *.80; // 20% Discount applying now
//         break;
//     }
//  }
//  return bestprice *12;
// };
// }

// myplan = new calAnnual ('Advance',2000,"200gb",134,'50',[6,12])
// yourplan = new calAnnual ('Basic',200,"20gb",13,10,[1,2,3,4,5,6,7,10,12])
// console.log(yourplan.calAnnual())
// console.log(myplan.calAnnual())
//====================================================

// function calYear(name,pages,space,price,months){
//    this.name= name,
//    this.pages= pages,
//    this.space= space,
//    this.price=price,
//    this.dis_monts=months

//    this.calYear= function(){
//       var bestprice = this.price;
//       var todayDate = new Date();
//       var discMonth = todayDate.getMonth()+1; // for 20% discount

//       for(i=0; i<this.dis_monts.lenght; i++){
//          if(this.dis_monts[i] === todayDate){
//             bestprice = this.price *.80;
//           }
// }
// return bestprice *12;
//    }

// }
// // name,pages,space,price,months
// myplan = new calYear('Basic_Plan','10_Pages','5Gb',[1,2,3])

// console.log(myplan.calYear());
                                    // Given me Error
