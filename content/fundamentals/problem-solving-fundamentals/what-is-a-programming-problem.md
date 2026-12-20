---
title: What is a programming problem?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A programming problem is a task you want a computer to do, explained clearly enough that the computer can do it step by step.

Most of programming is not typing code. It is understanding the task first. Once the task is clear, the code is the easy part.

## Think of making tea

Say you want a cup of tea. To make it, you need three things:

- **What you start with.** Water, a tea bag and a cup.
- **The steps.** Boil the water, put the tea bag in the cup, pour the water, wait a minute.
- **What you want at the end.** A cup of tea.

Every programming problem has these same three parts. In programming we call them **input**, **process** and **output**.

A person can fill in the missing details, like "use a clean cup". A computer cannot. It does exactly what you tell it, so the steps must be complete and in the right order.

## A small example

Here is a problem written in plain words:

> A shop sells three items. Find the total price.

Now break it into the three parts:

- **Input:** the three prices, for example `10`, `25` and `5`.
- **Process:** add the three prices together.
- **Output:** the total, `40`.

Only after this do we write code. Here it is in C++:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 25, c = 5;   // input: the three prices
    int total = a + b + c;       // process: add them
    cout << total << endl;       // output: prints 40
    return 0;
}
```

You do not need to understand every line yet. Just notice that the code has the same three parts as the sentence: some input, one step, and one output.

## What makes a problem clear enough to solve

- **The goal is specific.** "Make my app better" is vague. "Show the total price at checkout" is clear.
- **You know the input.** You can say what information the program receives.
- **You can tell when it is finished.** There is a result you can check against what you expected.

## Common mistakes

- **Starting to code too early.** First say the problem in plain words. A few minutes here saves a lot of time later.
- **Solving a bigger problem than the one asked.** Solve the small version first. You can improve it afterwards.

## Check yourself

Pick a small task, such as "check if a number is even". Write down its input, its steps and its output, without writing any code.
