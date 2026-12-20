---
title: Constant, O(1)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **constant time**, written **O(1)**, when the work it does stays the same no matter how big the input is. It is the best growth rate there is.

## Think of a light switch

Flipping a light switch takes the same effort whether the house has one room or a hundred. The size of the house does not matter. That is O(1).

Another picture is a numbered locker. If you know the number, you walk straight to it. A school with 50 lockers and a school with 5,000 lockers take you the same single step, once you know the number.

## What O(1) really means

The "1" does not mean "exactly one step". It means **a fixed number of steps that does not depend on *n***. Three steps, ten steps or a thousand steps are all O(1), as long as that number does not change when the input grows.

This is a very common misunderstanding, so it is worth saying clearly: **O(1) does not mean "fast" and it does not mean "one operation".** It means the cost does not *grow*. A loop that always runs exactly 1,000 times, however large the input is, is still O(1).

## Examples in code

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {10, 20, 30, 40, 50, 60, 70, 80};
    int n = 8;

    // 1. Reading an array item by its index
    cout << a[0] << endl;               // 10
    cout << a[n - 1] << endl;           // 80   (the last item costs the same as the first)

    // 2. A simple check on a number
    int x = 17;
    cout << (x % 2 == 0 ? "even" : "odd") << endl;   // odd

    // 3. A formula
    long long total = (long long)n * (n + 1) / 2;
    cout << total << endl;              // 36

    // 4. Swapping two values
    int temp = a[0];
    a[0] = a[1];
    a[1] = temp;
    cout << a[0] << " " << a[1] << endl;   // 20 10
    return 0;
}
```

Every one of these does the same small amount of work for 8 items or 8 million items:

- **Reading `a[i]`.** The computer works out the memory address directly from the index (you will see how in the array notes), so it never walks through the other items.
- **The even/odd test.** One calculation.
- **The formula.** A few arithmetic steps, with no loop.
- **The swap.** Three assignments.

## Other O(1) operations you will meet

- Adding or removing an item at the **top of a stack**.
- Adding to the **end of an array that has spare room** (when the array has to grow, a single add is occasionally more expensive. This is explained in the array notes).
- Looking up a key in a **hash table**, on average.
- Checking whether a number is odd or even, or whether a list's first item is something.

## How to recognise O(1)

Look at your code and ask: *"If I make the input a million times bigger, does this part run more times?"* If the answer is no, it is O(1). There are no loops over the input and no recursion that grows with it.

## The growth, side by side

| n | 10 | 1,000 | 1,000,000 |
| --- | --- | --- | --- |
| O(1) steps | 1 | 1 | 1 |

The line is flat. This is why O(1) is the goal whenever you can reach it. Much of data structure design (hash tables, arrays with indexes, stacks) is about getting common operations down to O(1).

## Common mistakes

- **Thinking O(1) means instant.** It means *predictable*, not necessarily tiny. One heavy step is still O(1).
- **Forgetting hidden loops.** `strlen`, `string` comparison or copying a vector looks like one line but loops over the data, so it is not O(1).
- **Calling a program O(1) because you only tested small inputs.** Always reason about how it scales.

## Check yourself

Is "print the first item of a list" O(1)? Is "print every item of a list" O(1)? Why?
