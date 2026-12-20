---
title: Linear, O(n)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **linear**, written **O(n)**, when the work grows in direct proportion to the input. Double the input and you double the work.

## Think of reading a book

Reading a book page by page takes time proportional to the number of pages. A 200-page book takes twice as long as a 100-page book. There is no shortcut: to read all of it, you must look at every page.

Another picture is looking for a friend in a crowd by checking faces one at a time. A crowd twice as big takes about twice as long.

## The most common shape: one loop over the input

If a loop visits each item once, and does a fixed amount of work for each, the algorithm is O(n).

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {4, 9, 2, 7, 5, 1, 8};
    int n = 7;

    // 1. Sum of all items: visits each item once
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    cout << sum << endl;                // 36

    // 2. Largest item: visits each item once
    int largest = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > largest) largest = a[i];
    }
    cout << largest << endl;            // 9

    // 3. Linear search: stops when it finds the target
    int target = 1;
    int steps = 0, found = -1;
    for (int i = 0; i < n; i++) {
        steps++;
        if (a[i] == target) { found = i; break; }
    }
    cout << found << " after " << steps << " checks" << endl;   // 5 after 6 checks
    return 0;
}
```

All three are linear. For the search, the best case is 1 check (the target is first) and the worst case is *n* checks (the target is last or missing). We say it is O(n) because we describe the **worst case**.

## Doubling the input

| n | 10 | 20 | 40 | 1,000,000 |
| --- | --- | --- | --- | --- |
| steps (about) | 10 | 20 | 40 | 1,000,000 |

The graph is a straight line, which is where the word *linear* comes from.

## A loop that skips items is still linear

These all run in O(n):

```cpp
for (int i = 0; i < n; i += 2) { ... }     // n / 2 steps
for (int i = 0; i < n; i++) { ... }        // n steps
for (int i = n - 1; i >= 0; i--) { ... }   // n steps
```

Going up by 2 gives half the steps, but half of *n* still grows in direct proportion to *n*. Big O ignores constant multipliers like "half" or "three times".

## Two loops one after the other

```cpp
for (int i = 0; i < n; i++) { ... }     // n steps
for (int i = 0; i < n; i++) { ... }     // n more steps
```

That is *n + n = 2n* steps in total, which is still O(n). Loops that run **one after another** are added, and the biggest one wins. Loops **inside one another** are multiplied (that is quadratic, and it comes next).

## Two different inputs

If you loop over two separate lists, one of size *n* and one of size *m*, you cannot merge them into one letter. The cost is **O(n + m)**. Use a different letter for each input.

## Where you meet O(n)

- Finding the largest, smallest or sum of a list.
- **Linear search** in an unsorted array.
- Copying an array, or printing every item.
- Reading input of size *n*.
- Counting how many times something appears.
- Many array and string tasks that need one pass, such as most of the "two pointers" and "sliding window" problems in the practice section.

## Linear is often the best possible

If an answer depends on *every* item (for example, the sum of a list), you must look at every item at least once, so you cannot beat O(n). A lot of good algorithm design is about turning a slow solution into a single linear pass.

## Common mistakes

- **Hidden loops.** `v.insert(v.begin(), x)` looks like one line, but it shifts every item, so it is O(n). Using it inside a loop makes the whole code quadratic.
- **Counting only the visible loop.** A function call inside the loop may itself be O(n).
- **Forgetting that "stopping early" is only the best case.** A loop with `break` can still be O(n) in the worst case.

## Check yourself

A program loops over a list of *n* items, and inside the loop calls a function that is itself O(n). What is the total time complexity?
