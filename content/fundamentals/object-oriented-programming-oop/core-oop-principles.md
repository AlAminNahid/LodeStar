---
title: Core OOP principles
reviewed: 2026-12-20
reviewEveryMonths: 12
---

OOP rests on four big ideas: **encapsulation**, **abstraction**, **inheritance** and **polymorphism**. They explain why OOP is useful, and not just how it looks. This note gives you the four ideas. The following topics go deeper into the last two.

## 1. Encapsulation: keep the data safe

Encapsulation means bundling the data with the functions that use it, and **hiding the data** so that it can only be changed in controlled ways.

Think of a cash machine. You cannot reach into the vault. You use the buttons, and the machine checks the rules, such as "you cannot take out more than you have". The money is hidden, and the buttons are the safe doorway.

In C++, you make the data `private`, and give `public` functions to work with it:

```cpp
#include <iostream>
using namespace std;

class BankAccount {
private:
    double balance = 0;                  // hidden from the outside

public:
    void deposit(double amount) {
        if (amount > 0) {                // the rule lives in one place
            balance += amount;
        }
    }
    double getBalance() {
        return balance;
    }
};

int main() {
    BankAccount acc;
    acc.deposit(100);
    acc.deposit(-50);                    // ignored: not allowed
    cout << acc.getBalance() << endl;    // 100
    // acc.balance = 1000000;            // error: balance is private
    return 0;
}
```

It prints `100`. Because `balance` is private, nobody can set it to a nonsense value directly. Every change must go through `deposit`, which checks the amount. Functions that read a private value, like `getBalance`, are often called **getters**. Ones that change it are called **setters**.

## 2. Abstraction: show only what matters

Abstraction means showing the simple outside and hiding the complicated inside. You drive a car with a steering wheel and pedals, without knowing how the engine works. The wheel and pedals are the **interface**.

In code, a class offers a few clear functions, like `deposit` and `getBalance`, and hides how they work. If the inner workings change later, everyone using the class is unaffected.

## 3. Inheritance: reuse what already exists

Inheritance lets a new class **build on an existing one**, and get its data and functions for free. A `Dog` is an `Animal`, so it can reuse everything about animals and add what is special to dogs. The next topic covers it fully.

## 4. Polymorphism: one name, many forms

Polymorphism means the **same call can behave differently** depending on the object. If you tell an `Animal` to `makeSound()`, a dog barks and a cat meows. The topic after next shows how.

## How they fit together

| Principle | One line | Benefit |
| --------- | -------- | ------- |
| Encapsulation | hide data behind functions | safer, controlled changes |
| Abstraction | show a simple interface | easier to use, free to change inside |
| Inheritance | build on existing classes | less repeated code |
| Polymorphism | same call, different behaviour | flexible, extendable code |

## Common mistakes

- **Making everything `public`.** Then there is nothing to protect, and anyone can break the rules.
- **Writing a getter and a setter for every field** without any checks. That hides nothing. The point is to **protect** the data.
- **Learning the words without the reason.** Each principle exists to make code easier to change.

## Check yourself

Why is it a good thing that `balance` is private in the example? What could go wrong if it were public?
