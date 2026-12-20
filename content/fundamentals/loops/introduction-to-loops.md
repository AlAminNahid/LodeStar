---
title: Introduction to loops
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A loop repeats a piece of code again and again, for as long as a condition stays true. Instead of writing the same lines many times, you write them once and tell the computer how many times to repeat.

## Think of washing a pile of plates

You do not write a separate instruction for every plate. You say: "**while** there are dirty plates left, pick one up, wash it and put it on the rack." The same steps repeat until the pile is gone. That is a loop.

## Why we need them

Suppose you want to print the numbers 1 to 5. Without a loop, you write five lines:

```cpp
cout << 1 << endl;
cout << 2 << endl;
cout << 3 << endl;
cout << 4 << endl;
cout << 5 << endl;
```

That is fine for 5. But what about 1000? Or what if the number is not known until the program runs? A loop solves this with the same few lines, however many times you need.

## The three ingredients

Almost every loop has these three parts:

1. **A start.** Where the counting begins, such as `i = 1`.
2. **A condition.** The question asked before each round: "should I go again?" The loop continues while the answer is `true`.
3. **A step.** Something that moves the loop forward, usually changing the counter, such as `i++`. Without it, the condition never changes, and the loop never ends.

Each round of a loop is called an **iteration**.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1;                    // 1. start
    while (i <= 5) {              // 2. condition: keep going while i is 5 or less
        cout << i << endl;        //    the body: the work to repeat
        i++;                      // 3. step: move forward
    }
    return 0;
}
```

It prints `1`, `2`, `3`, `4` and `5`, each on its own line. Here is what happens, step by step:

- `i` starts at 1. Is `1 <= 5`? Yes, so print 1, then `i` becomes 2.
- Is `2 <= 5`? Yes, so print 2, then `i` becomes 3.
- This continues until `i` becomes 6. Is `6 <= 5`? No, so the loop stops.

The code after the loop then runs as normal.

## What a loop is great for

- Doing something a set number of times, such as printing a pattern.
- Adding up a list of numbers.
- Repeating until something happens, such as waiting for correct input.
- Going through every item in a collection, which you will see in later topics.

## Good to know

- The condition is checked **before** each round. If it is false from the start, the loop body never runs, not even once.
- The code inside the curly brackets `{ }` is the **body** of the loop.

## Common mistakes

- **Forgetting the step.** If `i++` is missing, `i` stays 1, the condition is always true, and the loop never stops. This is called an infinite loop.
- **Getting the condition slightly wrong,** which makes the loop run one time too many or too few.

## Check yourself

What would the example print if the condition were `i < 5` instead of `i <= 5`? And how many times would the body run if `i` started at 10?
