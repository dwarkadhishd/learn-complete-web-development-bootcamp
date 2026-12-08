// 1. Property = Something the object HAS (name, age, yearsOfExperience).
// 2. Method   = Something the object CAN DO (a function saved inside the object).

// How it works:
// - Attach a function using `this.actionName = function() { ... }`.
// - Every object made from this factory automatically gets that action.
// - Run the action using dot notation with brackets: `person.clean()`.

// Watch out for:
// 1. Don't forget `()` when calling the method (`housekeeper1.clean()`). Without `()`, it won't run.
// 2. Watch spelling on factory names (`Housekeeper`, not `Househeeper`).

function Househeeper(name, age, yearsOfExperience) {
    this.name = name;
    this.age = age;
    this.yearsOfExperience = yearsOfExperience;
    this.clean = function() {
        alert("Cleaning in progress...");
    }   
}

var Househeeper1 = new Househeeper("Dwarka", 21, 12);
Househeeper1.clean;
 