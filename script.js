
let user ={
    id:1,
    name: "John",
    age: 30,
    address: {
        street: "123 Main St",
        city: "Harare"    }

}
const sym1=Symbol("id");
const sym2=Symbol("name");

user[sym1]=1;
user[sym2]="John";
    console.log(user[sym1]); // false