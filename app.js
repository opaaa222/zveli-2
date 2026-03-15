 1
 // let startNum = Number(prompt("შეიყვანეთ რიცხვი 100-დან 300-მდე:"));

// if (startNum >= 100 && startNum <= 300) {
//     console.log(`რიცხვები ${startNum}-დან 300-მდე, რომლებიც იყოფა 3-ზე:`);
//     for (let i = startNum; i <= 300; i++) {
//         if (i % 3 === 0) {
//             console.log(i);
//         }
//     }
// } else {
//     alert("გთხოვთ, შეიყვანოთ რიცხვი ზუსტად 100-დან 300-მდე შუალედში!");
// }

2
// let num1 = Number(prompt("შეიყვანეთ პირველი რიცხვი:"));
// let num2 = Number(prompt("შეიყვანეთ მეორე (გამყოფი) რიცხვი:"));

// if (num1 % num2 === 0) {
//     console.log("იყოფა");
// } else {
//     console.log("არ იყოფა");
// }
3
// let num = Number(prompt("შეიყვანეთ ნებისმიერი რიცხვი:"));

// if (num > 0) {
//     console.log("რიცხვი დადებითია");
// } else if (num < 0) {
//     console.log("რიცხვი უარყოფითია");
// } else {
//     console.log("რიცხვი 0-ია");
// }

4
// console.log("რიცხვები, რომლებიც იყოფა 2-ზე, მაგრამ არ იყოფა 6-ზე:");
// for (let i = 1; i <= 100; i++) {
//     if (i % 2 === 0 && i % 6 !== 0) {
//         console.log(i);
//     }
// }

5
// console.log("-100-დან 100-მდე რიცხვები, რომლებიც იყოფა 2-ზე და 3-ზე:");
// for (let i = -100; i <= 100; i++) {
//     if (i % 2 === 0 && i % 3 === 0) {
//         console.log(i);
//     }
// }

6
// console.log("-100-დან 100-მდე რიცხვები, რომელთა 4-ზე გაყოფის ნაშთია 1 ან 2:");
// for (let i = -100; i <= 100; i++) {
//     // ვაქცევთ ნაშთს დადებით რიცხვად Math.abs-ის დახმარებით
//     let remainder = Math.abs(i % 4); 
    
//     if (remainder === 1 || remainder === 2) {
//         console.log(i);
//     }
// }