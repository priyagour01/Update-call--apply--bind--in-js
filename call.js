// Call() : Function ko turant chalata hai or arguments normal formate me deta hai.
// call() , normal arguments (arg1,arg2) (yes , executes immediately).
// greet.call(person, 22, "Indore"); 

const person = {
    name : "Priya"
}
function greet(age, city) {
    let msg = `Hello ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(msg);
    document.getElementById("callOutput").innerHTML = msg;
}

// call() arguments
greet .call(person, 22, "Indore");



// Practice
const members = {
    name : "Chikuu"
}
function demo(age, city){
    let message = `Hello ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(message);
    document.getElementById('callOutput').innerHTML = message;
}

// call() arguments
demo.call(members, 22, "Indore");