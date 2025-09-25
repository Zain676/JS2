// Splice

let numbers = [1,2,3,4,5,6,7,8,9,10]

console.log("Original array:", numbers);


numbers.splice(3, 1, 100);
numbers.splice(4, 1, 200);
numbers.splice(5, 1, 300);

console.log("Array after splice:", numbers);


