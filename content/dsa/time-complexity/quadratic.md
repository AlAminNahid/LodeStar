---
title: Quadratic, O(n²)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **quadratic**, written **O(n²)**, when the work grows with the *square* of the input. Double the input and the work becomes **four times** as much. It usually comes from a loop inside another loop.

## Think of a handshake party

At a party of *n* people, everyone shakes hands with everyone else.

- 10 people: 45 handshakes.
- 100 people: 4,950 handshakes.
- 1,000 people: 499,500 handshakes.

The crowd grew 10 times, but the handshakes grew about **100 times**. Every new person must greet every person who is already there, so the more people there are, the more work each new arrival adds.

## The shape in code: nested loops

When for every item you look at every other item, the work is *n × n*.

```cpp
#include <iostream>
using namespace std;

int main() {
    int sizes[] = {10, 100, 1000};

    for (int n : sizes) {
        long long steps = 0;
        for (int i = 0; i < n; i++) {         // outer loop: n times
            for (int j = 0; j < n; j++) {     // inner loop: n times for each i
                steps++;
            }
        }
        cout << n << " -> " << steps << endl;
    }
    return 0;
}
```

It prints:

```text
10 -> 100
100 -> 10000
1000 -> 1000000
```

Ten times more input means a hundred times more work. Picture a grid of *n* rows and *n* columns: the number of cells is *n²*.

## A real example: checking for duplicates the slow way

To find out whether any two items in a list are equal, the simple method compares every pair.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {3, 8, 1, 9, 4, 8};
    int n = 6;

    bool duplicate = false;
    long long comparisons = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {     // only look at items after i
            comparisons++;
            if (a[i] == a[j]) duplicate = true;
        }
    }
    cout << duplicate << endl;                // 1  (8 appears twice)
    cout << comparisons << endl;              // 15
    return 0;
}
```

Here the inner loop starts at `i + 1`, so each pair is compared only once. That gives *n × (n − 1) / 2* comparisons: for 6 items, 15. It is only *half* of n², but half of a quadratic is still quadratic, because Big O ignores constant multipliers. At *n* = 1,000, this takes 499,500 comparisons, and at *n* = 1,000,000 it takes about 500 billion.

## Why it hurts

| n | O(n) | O(n²) |
| --- | --- | --- |
| 1,000 | 1,000 | 1,000,000 |
| 100,000 | 100,000 | 10,000,000,000 |
| 1,000,000 | 1,000,000 | 1,000,000,000,000 |

For a few thousand items, quadratic is fine. For hundreds of thousands, it is too slow to be useful. Many competitive problems give inputs of size 100,000 specifically to reject quadratic solutions.

## Not every nested loop is quadratic

What matters is **how many times each loop runs**, not just how deeply they are nested.

```cpp
for (int i = 0; i < n; i++)
    for (int j = 0; j < 5; j++) { ... }       // 5 n steps       -> O(n)

for (int i = 0; i < n; i++)
    for (int j = 1; j < n; j *= 2) { ... }    // n log n steps   -> O(n log n)

for (int i = 0; i < n; i++)
    for (int j = 0; j < i; j++) { ... }       // about n²/2      -> O(n²)
```

The first inner loop runs a fixed 5 times. The second doubles `j`, so it runs about log n times. Only the third, whose length depends on *n*, is truly quadratic. Always ask: *how many times does the inner loop run, in terms of n?*

## Where you meet O(n²)

- **Bubble sort, selection sort and insertion sort** (in their worst cases).
- Comparing **every pair** of items.
- Working through a **grid** or **matrix** of *n* by *n* cells.
- Naive solutions to many problems, which a better data structure (such as a hash set) reduces to O(n).

## Common mistakes

- **Writing the slow version out of habit.** If you catch yourself writing two nested loops over the same list, ask whether sorting, a hash set or a second pointer could remove one of them.
- **Counting `n(n−1)/2` as something smaller than quadratic.** It is quadratic.
- **Ignoring hidden loops.** A call to `find`, `erase` or `insert` on a vector inside a loop turns a linear-looking solution into a quadratic one.

## Check yourself

An O(n²) algorithm takes 2 seconds for 1,000 items. Roughly how long will it take for 3,000 items?
