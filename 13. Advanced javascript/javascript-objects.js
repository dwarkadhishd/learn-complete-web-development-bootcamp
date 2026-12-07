
// 1. Single Object Literal (good for one-off data)
var bellboy1 = {
    name: "Dwarkadhish",
    age: 20,
    nationality : "Indian" 
}


// --- Object = A single box holding info about ONE thing (like a contact card).
// --- Constructor Function = A "factory" that stamps out many similar boxes fast, so you don't have to re-type "name:", "age:", etc. every single time.
// -- `new` creates a brand-new empty box.
// -- `this` puts the values inside that specific box.
function Bellboy (name, age, nationality) {
    this.name = name;
    this.age = age;
    this.nationality = nationality;
}
var bellboy2 = new Bellboy ("Dhish", 20, "Indian");

