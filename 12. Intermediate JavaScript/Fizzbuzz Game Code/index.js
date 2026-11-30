// for (let i=1; i<=20; i++){
//     if (i % 3 == 0 && i % 5 == 0) {
//       console.log("Fizz");
//     } else if (i % 3 == 0) {
//       console.log("Buzz");
//     } else if (i % 5 == 0) {
//       console.log("FizzBuzz");
//     } else{
//       console.log(i);
//     }
// }

var output = [];
var count = 1;

function FizzBuzz() {
  
  if(count%3 === 0 && count%5 === 0) {
    output.push("FizzBuzz");
  }else if(count%3 === 0) {
    output.push("Fizz");
  }else if(count%5 === 0) {
    output.push("Buzz");
  }else{
    output.push(count);
  }

  count++;

  console.log(output);
}