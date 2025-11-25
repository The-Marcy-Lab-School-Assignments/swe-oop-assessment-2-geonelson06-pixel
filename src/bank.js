class BankAccount {
  // Static property to track all accounts
  static totalAccounts = 0;

  constructor(accountNumber, ownerName) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = 0; // FIX: balance must exist

    BankAccount.totalAccounts++; // FIX: correctly increment static counter
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`Deposited $${amount}. New Balance: ${this.balance}`);
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log('Insufficient funds.');
      return;
    }
    this.balance -= amount;
    console.log(`Withdrew $${amount}. New Balance: ${this.balance}`);
  }

  getBalance() {
    return this.balance;
  }

  static getTotalAccounts() {
    return BankAccount.totalAccounts;
  }
}

class Bank {
  constructor(name) {
    this.name = name;
    this.accounts = []; // FIX: accounts must be initialized
  }

  addAccount(account) {
    this.accounts.push(account);
  }

  findAccount(accountNumber) {
    return this.accounts.find((acc) => acc.accountNumber === accountNumber);
  }

  getTotalBalance() {
    return this.accounts.reduce((total, acc) => total + acc.balance, 0);
  }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { BankAccount, Bank };
