
class BankAccount {

    constructor(accountName, bankName, accountType, amountDeposited) {

        console.log("Customer's Bank Details");
        this.accountName = accountName;
        this.bankName = bankName

        if (accountType !== "Savings" && accountType !== "Current") {
            console.log("Invalid account type");
        }
        this.accountType = accountType;
        this.accountNumber = Math.floor(1000000000 + Math.random() * 9000000000);
        this.amountDeposited = amountDeposited;
        this.status = "Active";
        this.frozen = false;
    }

    accountDescription() {
        console.log(`Your account balance is ₦ ${this.amountDeposited}`);
    }

    deposit(amount) {

    if (this.status !== "Active") {
            console.log("Account is not active.");
            return;
    }

    if (this.frozen) {
        console.log("Account is frozen.");
        return;
        }
    
        this.balance += amount;

        console.log(`Deposit Successful.`);
        console.log(`New Balance: ₦${this.balance}`);
    }

}

let myAccount = new BankAccount( "Madugu","Opay","savings",10000);
console.log(myAccount);
myAccount.accountDescription();
