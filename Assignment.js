// Exercise 3 - Greater than Less than
let a = 4
let b = 3
if (a > b){
    console.log(`${a} is greater than ${b}`);
    
}else{ 
    console.log(`${a} is less than ${b}`);
    
}

a > b ? console.log(`${a} is greater than ${b}`) : console.log(`${a} is less than ${b}`);


// Exercise 4 - Even and Odd numbers modulus
let num = 9
if (num % 2 === 0){
    console.log(`${num} is an even number.`)

}else {
    console.log(`${num} is an odd number`);
    
}


//  Assignment = weekeend day or working day
// input as Saturday
// input as saturDay
// input as Friday
// input as friDay
// output = Saturday is a weekend
//  output - Friday is a weekeend

let day = `Friday`
day = day.toLowerCase()
Day = day.charAt(0).toUpperCase() + day.slice(1)

switch (day) {
    case `saturday`:
        case `sunday`:
        console.log(`${Day} is a weekend day`);
        
        break;
        case `monday`:
            case `tuesday`:
            case `wednesday`:
                case `thursday`:
                case `friday`:
                    console.log(`${Day} is a weekday day`);
                    break;

    default:
        console.log(`${Day} is invalid`)
        break;
}