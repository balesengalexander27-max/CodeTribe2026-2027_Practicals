function withdrawal(balance,amount){
    if (balance <= 0){
        return "ivalid amount";
    }
    if (balance > amount){
        return "insufficient funds";
    }
    if(amount > balance){
        amount = amount - balance;
        return "withdrawal succesful: " + balance + " new amount" + balance;
    }
    return "withdrawal successful: " + balance;

}
withdrawal(3000,1500)
balance = 500;
amount = 1000;

console.log(withdrawal(balance,amount))