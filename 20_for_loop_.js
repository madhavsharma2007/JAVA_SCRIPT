// //Loop is way which are using to do a continues task or we all we call the iterators
for (let index = 0; index < 10 ; index++) {
    const element = index;
    if (element === 5){
        console.log("5 is the best number");
    }
    console.log(element);
}
// we can not access the element outside the scope


for ( let i = 0; i <= 10 ; i++){
    console.log(`outer loop value: ${i}`);
    for (let j = 0; j <= 10 ; j++) {
        console.log(`inner loop value: ${j} and innner loop ${i}`);
        console.log(i + " * " + j + " = " + i * j);
    }
}

//practice question
arrayMy = ["flash" , "batman" , "supperman", "ironman"];
for ( let index = 0 ; index <= arrayMy.length; index++){
    const element = `${index} ${arrayMy[index]};`
    console.log(element);
}

// to stop your loop while any condition so there are two keywords 
// Break and Continue
for ( let index = 1; index < 20; index++){
    if ( index === 5) {
        console.log(`Detected 5 `);
        break
    }
    console.log(`values of the i ${index}`);
}

for ( let index = 1; index < 20; index++){
    if ( index === 5) {
        console.log(`Detected 5 `);
        break
    }
    console.log(`values of the i ${index}`);
}

// in continue it does'nt stop the loop but it will leave that point in it but in the case of break there is total brakage of loop it will not move forward after the condoition is once full filled.