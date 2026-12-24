//for of (loop);
// arr1 = [" ", " ", " "]
// arr2 = [{},{},{}]

// in this loop we doesw need any increment state.
//QUESTION 1
const arr = [1, 2, 3, 4, 5]
for (const num of arr){
    console.log(num);
}
//QUESTION 2
const greetings = "Hello World";
for (greet of greetings){
    console.log(`Each charcter is ${greet}`)
};

//Maps (data type new)
const map = new Map()
map.set('IN', "India");
map.set('USA', "United Statea Of America");
map.set('Fr', "France");
console.log(map);

for (const key of map) {
    console.log(key);
}

for (const [key, value] of map) {
    console.log(key, ' :- ',value);
}

//obj

// //wrong method
// const myObj = {
//     'game1' : 'NFS',
//     'game2' : 'spiderman'
// }
// for ( const [key, value] of myObj) {
//     console.log(key, ':-',value);
// }


// FOR IN (LOOP) -- > for in loop gives you keys
const myObj = {
    js : "javascript",
    cpp : "c++",
    rb : "ruby",
    swift : "swift by apple"
}

for ( const key in myObj){
    console.log(`${key} fullform ---> ${myObj[key]}`);
}

const programming = ["js", "cpp" , "python", "java", "ruby", "rust"];
for ( const key in programming){
    console.log(`${key} language number for ${programming[key]}`);
}


// loop which will use too much in array --> "for each" loop and 
const coding = ["js" , "html" , "react" , "next.js" , "css" , "taliwind css"];
// coding.forEach( function (language){
//     console.log(language);
// })

// ARROW FUNCTION
coding.forEach( (lang) => {
    console.log(lang);
})

//another question
function printMe(item){
    console.log(item);
}
coding.forEach(printMe);

// another way
coding.forEach( (item, index, arr)=> {
    console.log(item, index, arr);
})

// another question onjects inside the array
const myCoding = [
    {
        languagename : "javascript",
        languagefilename : ".js"
    },
    {
        languagename : "python",
        languagefilename : ".py"
    },
    {
        languagename : "java",
        languagefilename : ".java"
    }
]

myCoding.forEach ( (item) => {
    console.log(item);
    console.log(item.languagename);
    console.log(item.languagefilename);
})