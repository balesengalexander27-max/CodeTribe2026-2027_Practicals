let number = [2,1,6,5,8,7]
let i=0;
while(i<number.length){
    if (number[i]%2 === 0){
        console.log(number[i])
    }
    i++;
}

//for loop

for(let i =1; i <= 10; i++){
    if (i === 3 || i === 6){
        continue;
    }
    console.log(i)
}

//nested loop

const arr =[1, 2, 3, 4, 5, 6, 7]
for(let i = 0; i < arr.length; i++){
    console.log(arr)
}