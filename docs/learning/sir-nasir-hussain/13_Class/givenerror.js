
function calYear(name,pages,space,price,months){
    this.name= name,
    this.pages= pages,
    this.space= space,
    this.price=price,
    this.dis_monts=months
 
    this.calYear= function(){
       var bestprice = this.price;
       var todayDate = new Date();
       var discMonth = todayDate.getMonth()+1; // for 20% discount
 
       for(i=0; i<this.dis_monts.lenght; i++){
          if(this.dis_monts[i] === todayDate){
             bestprice = this.price *.80;
           }
 }
 return bestprice *12;
    }
 
 }
 // name,pages,space,price,months
 myplan = new calYear('Basic_Plan','10_Pages','5Gb',[1,2,3])
 
//  console.log(myplan.calYear()); given me error
 console.log(myplan); // that's correct but not count the percentage!