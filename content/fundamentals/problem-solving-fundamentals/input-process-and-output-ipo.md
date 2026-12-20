---
title: Input, process and output (IPO)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

IPO stands for **input, process, output**. It is a simple way to look at any program: it takes something in, does some work on it, and gives something back.

## Think of a vending machine

You put in coins and press a button. That is the **input**. Inside, the machine checks the money and picks your snack. That is the **process**. Then the snack drops out. That is the **output**.

Every program works like this, from a tiny calculator to a huge website.

## The three parts

- **Input** is the data your program starts with. It can come from the person using it (typing a number), from a file, or it can simply be fixed values inside the code.
- **Process** is the work done on that data. It is the calculating, comparing and deciding. This is where most of your thinking goes.
- **Output** is the result your program gives back. It might be text on the screen, a saved file, or a number.

## An example

> Read two numbers and print their average.

- **Input:** two numbers typed by the user.
- **Process:** add them, then divide by 2.
- **Output:** the average.

Here it is in C++:

```cpp
#include <iostream>
using namespace std;

int main() {
    double a, b;
    cin >> a >> b;                 // input: the user types two numbers
    double average = (a + b) / 2;  // process: add them, divide by 2
    cout << average << endl;       // output: show the result
    return 0;
}
```

If the user types `6 10`, the program prints `8`. You do not need to understand every symbol yet. Look at how the code follows the same three parts as the sentence above.

## Good to know

- **Some programs have no input.** A program that just prints "Hello" only has an output.
- **The process can have many steps.** Our example had one. Real programs often have dozens.
- **There can be more than one input or output.** A program might read a name and an age, and print two lines.

## A habit that helps

When you are stuck, ask two questions: "What do I have?" and "What do I need?" The first is your input and the second is your output. The process is the gap you must fill.

## Common mistakes

- **Mixing the parts together.** Finish the calculation first, then print. Printing in the middle of the work makes code confusing.
- **Forgetting an input.** If your formula needs a value, make sure it comes from somewhere.

## Check yourself

You want to turn a temperature in Celsius into Fahrenheit using `F = C × 9 / 5 + 32`. What is the input? What is the process? What is the output?
