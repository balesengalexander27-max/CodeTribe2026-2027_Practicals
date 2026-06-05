function deposit(currentBalance,depositAmount){
    if(depositAmount <= 0){
        return "Invalid amount";
    }
    if(depositAmount > 0 && depositAmount <= 10000){
        currentBalance = currentBalance + depositAmount;
        return "Deposit Succesful:" + depositAmount + "New Balance " + currentBalance;
    }

    if (depositAmount > 10000){
        return "Deposit amount limit exceeded";
    }

}

depositAmount= 5000;
currentBalance= 10000;
console.log(deposit(currentBalance,depositAmount));




