
// let plan ={
//     name:'Basic',
//     price: 3.99,
//     space: 44,
//     transfer:1000,
//     page: 20, 
//     discount_mounts:[6,7,8,12]
// }

function Plan(name, price, space, transfer, pages) {
    this.nameConstracter = name;
    this.priceee = price; // no nessecery to variable is same 
    this.space = space;
    this.transfer = transfer;
    this.pages = pages;
    this.service_provider ="Connected";
    }

    Admin_plan= new Plan('Admin',22,200,'Unlimited','As you Wish','Unlimited')
    My_plan = new Plan('Advance',10.99,10000,5000,10);
    Your_plan= new Plan('Basic ',2.99,100,500,5);
    Pro_plan = new Plan("Ultimate", 9.99, 2000, 20000, 500);

// Now we Can Create so many plain for this method that's callecd Costracter 
    console.log(Admin_plan);
    console.log(My_plan);
    console.log(Your_plan);

