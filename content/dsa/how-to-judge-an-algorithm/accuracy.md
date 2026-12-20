---
title: Accuracy
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Before asking how fast an algorithm is, ask the first and most important question: **does it give the right answer?** This is called *accuracy*, or *correctness*. A very fast algorithm that gives wrong answers is useless.

## Think of a calculator

Suppose you buy a calculator that shows answers instantly, but it is wrong one time in ten. You would never use it. Speed matters only *after* the answer can be trusted.

## What "correct" means

An algorithm is correct when, for **every valid input**, it stops and gives the right output. The words *every valid input* matter. An algorithm that works for your three test cases but fails for a fourth is not correct.

So you must think about unusual inputs, which are called **edge cases**:

- an empty list
- a list with one item
- all items equal
- negative numbers or zero
- the biggest and smallest values allowed
- the answer being at the very start or the very end

Most bugs hide in edge cases.

## Example 1: a bug that looks fine

Here is an attempt to find the largest number. It works on normal inputs.

```cpp
#include <iostream>
using namespace std;

int wrongLargest(int a[], int n) {
    int largest = 0;                    // the mistake: assuming 0 is small enough
    for (int i = 0; i < n; i++) {
        if (a[i] > largest) largest = a[i];
    }
    return largest;
}

int rightLargest(int a[], int n) {
    int largest = a[0];                 // start from a real item
    for (int i = 1; i < n; i++) {
        if (a[i] > largest) largest = a[i];
    }
    return largest;
}

int main() {
    int normal[] = {4, 9, 2};
    int negatives[] = {-7, -3, -8};

    cout << wrongLargest(normal, 3) << endl;      // 9   (looks fine)
    cout << wrongLargest(negatives, 3) << endl;   // 0   (wrong! there is no 0 in the list)
    cout << rightLargest(negatives, 3) << endl;   // -3  (correct)
    return 0;
}
```

The first version passes the easy test and fails the moment every number is negative. It *looks* right, and that is what makes this kind of bug dangerous.

## Example 2: a method that sounds right but is not

Suppose you must pay an amount using the **fewest coins**, and the coins are 1, 3 and 4. A natural idea is the *greedy* method: always take the biggest coin that still fits.

For the amount **6**:

- Greedy picks 4, then 1, then 1. That is **3 coins**.
- But 3 + 3 is only **2 coins**.

```cpp
#include <iostream>
using namespace std;

int main() {
    int coins[] = {4, 3, 1};            // biggest first
    int amount = 6;
    int used = 0;

    for (int i = 0; i < 3; i++) {
        while (amount >= coins[i]) {
            amount -= coins[i];
            used++;
        }
    }
    cout << used << endl;               // 3, but the best answer is 2
    return 0;
}
```

The method is simple, fast and wrong for these coins. (For everyday coins like 1, 5, 10 and 25, it does happen to work, which is why the mistake is easy to miss.) The lesson: **an algorithm that works on a few examples is not proven correct.**

## How to check that an algorithm is correct

1. **Test many cases**, especially edge cases. This can find bugs but can never *prove* there are none.
2. **Reason about it.** Ask what stays true at every step of the loop, and why that means the final answer is right. Computer scientists write this reasoning as a *proof*. For learning, a clear explanation in your own words is a good start.
3. **Compare with a slow, obviously correct version.** A simple brute-force method is easy to trust. If your clever method agrees with it on many inputs, you gain confidence.

## Exact and approximate answers

Most of the time, "accurate" means exactly right. Some problems are so hard that the best known fast algorithms give only an answer that is *close enough*, such as a route that is nearly the shortest. These are called **approximation algorithms**, and they come with a guarantee about how far off they can be. Even then, accuracy is part of the judgement: you accept a small error knowingly, in exchange for speed.

Computers also store decimal numbers with limited precision, so `0.1 + 0.2` is not stored as exactly `0.3`. When you work with decimals, tiny errors are normal, and a good algorithm keeps them under control.

## Why this comes first

Judge an algorithm in this order:

1. Is it **correct**?
2. Is it **fast enough**? (time complexity)
3. Does it use **reasonable memory**? (space complexity)

A slow correct algorithm can be improved. A fast wrong one has to be thrown away.

## Common mistakes

- **Trusting a couple of examples.** Always try the empty, single-item, all-equal and negative cases.
- **Assuming a "sensible" shortcut is right.** The greedy coin example shows how convincing a wrong method can be.
- **Starting a variable with a made-up value** such as `0` for a maximum or `INT_MAX` for a minimum, without checking that it can never be a real answer.

## Check yourself

What would `rightLargest` do for an *empty* list (`n = 0`)? What should a good algorithm do in that case?
