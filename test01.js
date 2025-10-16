//commonJS
let iota = require('./iota.js');
//ถ้าระบุไปในตัวใส่ใน {} 
let {showSmile} = require('./iotb.js');

console.log(iota.data)

iota.funcA();

console.log(iota.funcA(10, 20))

showSmile();