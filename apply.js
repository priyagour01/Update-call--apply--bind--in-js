// apply() : Function ko turant chalata hai, but arguments array formate me return karta hai,
// apply(), array arguments [arg1,arg2] (yes, exucute immediately...)
// greet.apply(person[22, "Indore"]);

const person2 = {
    name : "Sonu"
};
function showDetails(age, city) {
    let msg = `Hello ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(msg);
    document.getElementById("applyOutput").innerHTML = msg;
}
// apply() arguments array formate me
showDetails.apply(person2, [26, "Bhopal"]);


const members2 = {
    name : "Priya"
}
function demoDetails(age, city) {
    let message2 = `Welcome ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(message2);
    document.getElementById("applyOutput").innerHTML = message2;
}
demoDetails.apply(members2, [23, "Bhopal"])