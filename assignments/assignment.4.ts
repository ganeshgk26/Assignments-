const transactions:number[] = [5000,-2000,3000,-15000,-200,-300,4000,-3000];

let totalCredits:number = 0;
let totalDebits:number =0;
let totalCreditAmount:number = 0;
let totalDebitAmount:number = 0;
let suspiciousTransactions:number = 0;


        // Iterate through each transaction in the array
for (const amount of transactions){
    if (amount>0){
      // Credit transaction
      totalCredits++;
      totalCreditAmount+= amount;

      // Check for suspiciously large credit transaction
if(amount>10000){
    console.log("Suspicious credit transactions with Amount: ${amount}");
    suspiciousTransactions++;
}

    }else{
        totalDebits++;
        totalDebitAmount -= amount;

        if (amount<-10000){
            console.log("Suspicious debit transactions with amount : ${amount}");
            suspiciousTransactions++;
        }
    }
}

//final balance 
const finalBalance: number = totalCreditAmount - totalDebitAmount;

  // Print summary
        console.log("----- Transaction Summary -----");
        console.log("Total number of credit transactions:", totalCredits);
        console.log("Total number of debit transactions:", totalDebits);
        console.log("Total amount credited:", totalCreditAmount);
        console.log("Total amount debited:", totalDebitAmount);
        console.log("Final remaining amount in the account:", finalBalance);
        console.log("Total number of suspicious transactions:", suspiciousTransactions);

        export{};
        
