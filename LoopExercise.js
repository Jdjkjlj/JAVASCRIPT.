// //0 to 10
for(let num = 0; num <= 10; num++){
    console.log(num);
}
num = 0
while (num <= 10) {
    console.log(num);
    num++
}   
num = 0
do {console.log(num);
    num++
} while (num <= 10);


// 10 to 0
for(let num = 10; num >= 0; num--){
    console.log(num);
    
}
num = 10
while (num >= 0) {
    console.log(num);
    num--  
}
num = 10
do {
    console.log(num);
    num--
} while (num >= 0);


// 0 to 100
for(let num = 0; num <=100; num++){
    console.log(num);
    
}


// loop pattern
for (let num = 1; num <= 7; num++){
    console.log("#".repeat(num));
    
}


// Multiplication table-
for (let i = 0; i <= 10; i++) {
     console.log(i);
     for (let j = 10; j >= 0; j--) {
            console.log(`${i} * ${j} = ${i * j}`);
        }
    }

i = 0
while (i <= 10) {
    console.log(i);
    j = 10
    while (j >= 0) {
        console.log(`${i} * ${j} = ${i * j}`);
        j--
    }
    i++ 
}
i = 0
do {
    console.log(i);
    j = 10
    do {
        console.log(`${i} * ${j} = ${i * j}`);
        j--
    } while (j >= 0);
    i++
} while (i <= 10)

// Loop pattern
for (let i = 0; i <= 10; i++ ){
    console.log(`${i}  ${i * i}  ${i * i * i}`)
}
i = 0
while (i <= 10) {
    console.log(`${i}  ${i * i}  ${i * i * i}`);
    i++
}
i = 0 
do {
    console.log(`${i}  ${i * i} ${i * i * i}`);
    i++
} while (i <= 10);


// Even Number
for (let i = 0; i <= 100; i++){
    if (i % 2 === 0) {
        console.log(`${i} is an even number.`);
        
    }
}
i = 0
while (i <= 100) {
    if (i % 2 === 0) {
        console.log(`${i} is an even number.`);
        
    }
    i++
}
i = 0
do {
    if (i % 2 === 0) {
        console.log(`${i} is an even number.`);
        
    }
    i++
} while (i <= 100);


// Odd Number
for (let i = 0; i <= 100; i++){
    if (i % 3 === 1) {
        console.log(`${i} is an odd number.`);
        
    }
}
i = 0
while (i <= 100) {
    if (i % 3 === 1) {
        console.log(`${i} is an odd number.`);
        
    }
    i++
}
i = 0
do {
    if (i % 3 === 1) {
        console.log(`${i} is an odd number.`);
        
    }
    i++
} while (i <= 100);


// Prime Number
for (let num = 2; num <= 100; num++) {
    let isPrime = true

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false
            break
        }
    }

    if (isPrime) {
        console.log(num)
    }
}
num = 2
while (num <= 100) {
    let isPrime = true
    let i = 2

    while (i < num) {
        if (num % i === 0) {
            isPrime = false
            break
        }
        i++
    }

    if (isPrime) {
        console.log(num)
    }
    num++
}
num = 2
do {
    let isPrime = true
    let i = 2

    do {
        if (num % i === 0) {
            isPrime = false
            break
        }
        i++
    } while (i < num)

    if (isPrime) {
        console.log(num)
    }
    num++
} while (num <= 100)