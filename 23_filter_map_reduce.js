// IN THIS LECTURE WE ARE GOING TO FILTER , MAP , REDUCE. ALL THE CONCEPTS IN THE SAME FILE.

// const coding = ["js", "java" , "python" , "cpp"]
// const values = coding.forEach( (item) => {
//     console.log(item);
// })

// console.log(values);

// EXAMPLES

//.filter --->  this is used to filter out your new array that consist the elements which are able to qualify your condition given in the function
const MyNums = [1, 2, 3, 4, 5, 6 , 7]
// const newNums = MyNums.filter( (num) => num > 4)
// console.log(newNums);

// by foreach method
// const newNums = [] ;
// MyNums.forEach( (num) => {
//     if (num > 4){
//         newNums.push(num);
//     }
// })
// console.log(newNums);

//books example and this help use to learn how we acces our data through this in the database using this.
const books = [
  { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
  { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
  { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
  { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
  { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
  { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
];
//PART1
// finding book on the genre == histroy
// const Userbooks = books.filter( (bk) => bk.genre === "History");
// console.log(Userbooks);

//PART2
// finding the book on the basis of publish year
// const Userbooks = books.filter( (bk) => { return bk.publish >= 2000});
// console.log(Userbooks);

//PART3
// const Userbooks = books.filter( (bk) => { return bk.publish >= 1950 && bk.genre === "Non-Fiction"});
// console.log(Userbooks);


//.map --> this also have you to change in the given values of the array of the dirrent function
const nums = [1,2,3,4,5,6,7,8,9,10];
// const numsNew = nums.map( (num) => num+10 );
// console.log(numsNew);

//CHANNING ---> adding too many methods to one case only
const numsnew = nums
.map((num) => num * 10)
.map((num) => num + 2)
.filter((num) => num >= 40); 
console.log(numsnew);


//.reduce ---> 
const numArray = [1,2,3]
// const Mytotal = numArray.reduce((acc , currval) => {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval;
// },0);// this accumulator value
// console.log(Mytotal);

const Mytotal = numArray.reduce((acc, currval) => acc + currval, 0);
console.log(Mytotal);

//example in this case
const ShoppingCart = [
    {
        itemNmae : "js course",
        price : 2999,
    },
     {
        itemNmae : "java course",
        price : 999,
    },
     {
        itemNmae : "python course",
        price : 1999,
    },
     {
        itemNmae : "react course",
        price : 3999,
    }
]
const price = ShoppingCart.reduce( (acc, item) => acc + item.price , 0 );
console.log(price);