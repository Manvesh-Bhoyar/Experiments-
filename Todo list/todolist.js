// // // // // let fetchVideos = new Promise((resolve, reject) => {

// // // // //     let success = true;

// // // // //     if (success) {
// // // // //         resolve(["HTML", "CSS", "JavaScript"]);
// // // // //     } else {
// // // // //         reject("Unable to fetch videos");
// // // // //     }

// // // // // });

// // // // // fetchVideos
// // // // //     .then(videos => {
// // // // //         console.log(videos);
// // // // //     })
// // // // //     .catch(error => {
// // // // //         console.log(error);
// // // // //     })
// // // // //     .finally(() => {
// // // // //         console.log("Request Completed");
// // // // //     });

// // // // async function greet() {
// // // //     return "Hello";
// // // // }

// // // // greet().then(data => console.log(data));

// // // // // Output: Hello

// // // async function getData() {
// // //     console.log("1. Start");

// // //     let response = await fetch(url);
// // //     let data = await response.json();

// // //     console.log("3. Data received");
// // // }

// // // getData();

// // // console.log("2. End");

// // async function fetchVideos() {
// //     try {
// //         let response = await fetch("https://jsonplaceholder.typicode.com/posts");

// //         if (!response.ok) {
// //             throw new Error("Something went wrong");
// //         }

// //         let data = await response.json();

// //         console.log(data);
// //     }
// //     catch (error) {
// //         console.log(error);
// //     }
// // }

// // fetchVideos();

// // console.log('hello ji')

// try {
//     let result = 10 / 0;
//     console.log(result);

//     console.log(unknownVariable);
// }
// catch (error) {
//     console.log("Error:", error.message);
// }

const languages = ["HTML", "CSS", "JavaScript"];

const [a , b, c] = languages;

console.log(a);
console.log(b);
console.log(c);


let timer = setTimeout(() => {
    console.log("Hello");
}, 5000);

const currentDate = new Date(2024,11,4);

console.log(currentDate);