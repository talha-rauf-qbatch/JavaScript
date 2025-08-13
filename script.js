// var a = 10;
// // let b = 20;
// // const c =30;
// {
//     var a = 100;
//     let b = 200;
//     const c = 300;
//     console.log(a,b,c);
// }
// console.log(a,b,c);




// function createCounter() {
//     let count = 0; // private state

//     return function() {
//         count++;
//         return count;
//     };
// }

// const counter = createCounter();

// console.log(counter()); // 1
// console.log(counter()); // 2
// console.log(counter()); // 3




// console.log("Start");

// setTimeout(() => console.log("setTimeout (callback queue)"), 0);

// Promise.resolve().then(() => console.log("Promise (microtask queue)"));

// [1, 2, 3].map(n => console.log("Map: " + n));

// console.log("End");





// console.log(typeof null);
// console.log(typeof Array);




// const pricesUSD = [10, 20, 30];
// const pricesINR = pricesUSD.map(price => price * 83); 
// console.log(pricesINR); // [830, 1660, 2490]









// const products = [
//    { name: "Laptop", inStock: true },
//    { name: "Mouse", inStock: false },
//    { name: "Keyboard", inStock: true }
//  ];
//  const available = products.filter(p => p.inStock);
//   console.log(available);
  
  








//   const inventory = [
//     { name: "Laptop", quantity: 4 },
//     { name: "Mouse", quantity: 10 },
//     { name: "Keyboard", quantity: 5 }
//   ];
//   const totalQty = inventory.reduce((sum, item) => sum + item.quantity, 0);
//   console.log(totalQty); // 19

  





//   console.log('A');

// setTimeout(() => console.log('B'), 0);

// Promise.resolve()
//     .then(() => console.log('C'))
//     .then(() => console.log('D'));

// console.log('E');
