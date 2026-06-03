let marks = [65 , 68, 56, 51, 50, 50, 60]

function calculateMarks(){
    let totalmarks = 0;
    for(let i = 0 ; i < 7; i++){
        totalmarks+=marks[i];

    }
    return totalmarks ;
}

calculatemarks();
console.log(calculatemarks())