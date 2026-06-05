function bankingfees(amount){
    if (amount <=0){
        return 0;
    }
    else if(type === "deposit"){
        return amount * 0.01;
    }
    else if(type === "withdraw"){
        let fee = amount * 0.02;
        return fee <2?2:fee;
    }
    else if(type === "send"){
        return 5;
    }
    let fee = amount **0.02;
    fee (60/2);{
        return 2;
    }
}