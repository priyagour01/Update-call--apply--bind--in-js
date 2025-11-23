// Bind() : bind function ko return karta h (execute baad me hota h).
// bind(), normal argmnets , no return new function (baad me call karta h)

const person3 = {
    name : "Lokesh Gour"
};
function display(age, city){
    let msg = `Hello ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(msg);
    document.getElementById('bindOutput').innerHTML = msg;
}
// bind() retunr arguments
let showmsg = display.bind(person3, 26, "Shahganj");

const person4 = {
    name : "Priya Gour"
};
function display1 (age, city) {
    let demo = `Welcome ${this.name}, Age: ${age}, City: ${city}<br>`;
    console.log(demo);
    document.getElementById('bindOutput').innerHTML = demo ;
}
let showMsg = display1.bind(person4, 24, "Shahganj");