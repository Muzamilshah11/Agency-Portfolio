class Employ{
    constructor(id,fname,lname,salary,department){
        this.id = id,
        this.fname = fname,
        this.lname = lname,
        this.lname = lname,
        this.salary = salary,
        this.department = department

    }
    Employ_Details(){
        document.write(`
        Employ_id:${this.id}<br>
        Employ_Name:${this.fname } ${this.lname } <br>
        Employ_Salary:${this.salary } <br>
        Employ_Department:${this.department }<br>
        ==============================<br>
        `)
    }

}
const emp1=new Employ(1,'Ali','Khan',68900,'IT');
const emp2=new Employ(2,'Khan','Akbar',44990,'Health');
const emp3=new Employ(3,'Ahamad','Khan',54900,'Finance');
const emp4=new Employ(4,'Haroon','Gul',59900,'Forest');


Employ_list = [emp1,emp2,emp3,emp4];

for(i=0;i<Employ_list.length;i++){
    Employ_list[i].Employ_Details()
    
}

// document.write(Employ_list);
// console.log(Employ_list);