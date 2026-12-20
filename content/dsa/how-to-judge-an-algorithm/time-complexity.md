---
title: Time complexity
reviewed: 2026-12-20
reviewEveryMonths: 12
---

**Time complexity** tells you how the running time of an algorithm *grows* as the input gets bigger. It is not a stopwatch reading. It is a way of describing how many steps the algorithm needs for an input of size *n*.

## Think of three ways to find a name

You need a person's name in a list.

- Read the whole list from the top: with 10 names you do about 10 checks, and with 10,000 names about 10,000.
- Open a sorted phone book in the middle and keep halving: 10,000 names take only about 14 looks.
- Ask a friend who already knows: one step, whatever the size.

All three give the right answer. What differs is **how the effort grows when the list grows**. Time complexity is the name for that growth.

## Why not just use a stopwatch?

Measuring seconds sounds simple, but the result depends on things that have nothing to do with the algorithm:

- how fast your computer is
- what else is running
- the programming language and the compiler
- which input you happened to test

An old laptop and a new server give different seconds for the same algorithm. We want a measure that is the same everywhere. So instead of seconds, we **count steps** (basic operations such as a comparison, an addition or an assignment), and we watch how that count grows with the input size *n*.

## Counting steps

Look at three small pieces of code and count how many times the marked line runs.

```cpp
#include <iostream>
using namespace std;

long long first(int /* n is ignored */) {   // same work however big n is
    long long steps = 0;
    steps++;
    return steps;
}

long long second(int n) {           // one loop over n
    long long steps = 0;
    for (int i = 0; i < n; i++) {
        steps++;
    }
    return steps;
}

long long third(int n) {            // a loop inside a loop
    long long steps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            steps++;
        }
    }
    return steps;
}

int main() {
    int sizes[] = {10, 100, 1000};
    for (int n : sizes) {
        cout << n << ": " << first(n) << " " << second(n) << " " << third(n) << endl;
    }
    return 0;
}
```

It prints:

```text
10: 1 10 100
100: 1 100 10000
1000: 1 1000 1000000
```

When *n* grows ten times, the first function does the same work, the second does ten times more, and the third does a hundred times more. These three growth patterns are called **constant**, **linear** and **quadratic**. Time complexity is about recognising them.

## What do we count against?

We measure growth against the **size of the input**, which we call *n*. For a list, *n* is the number of items. For a number, it can be the number's size. When there are two inputs, such as two lists, we use two letters, *n* and *m*.

## Best, average and worst case

The same algorithm can take different amounts of work on different inputs of the same size. Say you search for a number in an unsorted list of *n* items:

- **Best case:** it is the first item. One check.
- **Worst case:** it is the last item, or not there at all. *n* checks.
- **Average case:** about half the list, *n / 2* checks.

Usually we talk about the **worst case**. It is a guarantee: "this will never take more than so many steps." Planning for the worst keeps your program safe.

## The common growth rates

From fastest to slowest, these are the growth rates you will meet again and again. Each has its own note in the next group.

| Name | Written | Doubling the input... |
| --- | --- | --- |
| Constant | O(1) | does the same work |
| Logarithmic | O(log n) | adds one more step |
| Linear | O(n) | doubles the work |
| Linearithmic | O(n log n) | a little more than doubles it |
| Quadratic | O(n²) | makes it 4 times as much |
| Exponential | O(2ⁿ) | squares the work |
| Factorial | O(n!) | explodes |

To feel the difference, here is roughly how many steps each needs for *n* = 1,000:

| Growth | Steps for n = 1,000 |
| --- | --- |
| O(1) | 1 |
| O(log n) | 10 |
| O(n) | 1,000 |
| O(n log n) | 10,000 |
| O(n²) | 1,000,000 |
| O(2ⁿ) | a number with over 300 digits |

If one step takes a nanosecond, the quadratic one finishes in a millisecond, while the exponential one will not finish before the sun burns out. That is why we care.

## Time complexity is about growth, not exact speed

An algorithm with a better growth rate wins **once the input is big enough**, even if it is slower on tiny inputs. Time complexity does not say "this is faster than that for your 5-item list". It says "if the data keeps getting bigger, this one will cope and that one will not."

## Common mistakes

- **Measuring seconds and calling it complexity.** Complexity counts steps against input size.
- **Looking only at one run.** Think about the worst input, not just the one you tried.
- **Thinking fewer lines means faster.** One line can hide a loop. Always ask how many times it runs.

## Check yourself

If an algorithm takes 3 steps for *n* = 10 and 30 steps for *n* = 100, which growth pattern from the table above does it look like?
