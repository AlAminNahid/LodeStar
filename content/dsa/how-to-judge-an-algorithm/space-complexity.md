---
title: Space complexity
reviewed: 2026-12-20
reviewEveryMonths: 12
---

**Space complexity** tells you how much **memory** an algorithm needs, and how that need grows as the input gets bigger. It is the memory twin of time complexity.

## Think of a workbench

Say you are sorting a pile of papers. You can sort them *in place*, shuffling them on the same table. Or you can spread them across a second table, make a whole new sorted pile, and then collect it. Both finish the job, but the second needs twice the table space. Space complexity measures that extra table space as the pile grows.

## Two kinds of space

1. **Input space.** The memory that holds the input itself. You cannot avoid it, and every algorithm pays it.
2. **Auxiliary space.** The **extra** memory the algorithm uses to do its work: temporary variables, helper arrays, and the call stack when it uses recursion.

When people say "space complexity" they usually mean the **auxiliary space**, because that is the part the algorithm controls. (Some books count input plus extra. Always check which one is meant.)

## Example 1: constant extra space

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {4, 9, 2, 7, 5};
    int n = 5;

    int sum = 0;                         // one extra variable
    for (int i = 0; i < n; i++) {        // another one
        sum += a[i];
    }
    cout << sum << endl;                 // 27
    return 0;
}
```

Whether the array has 5 items or 5 million, this uses just two extra variables. The extra memory does not grow with *n*, so it is **O(1) space**.

## Example 2: extra space that grows with the input

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {1, 2, 3, 4, 5};
    int n = 5;

    int* copy = new int[n];              // a second array of size n
    for (int i = 0; i < n; i++) {
        copy[n - 1 - i] = a[i];          // fill it in reverse
    }
    for (int i = 0; i < n; i++) cout << copy[i] << " ";   // 5 4 3 2 1
    cout << endl;

    delete[] copy;
    return 0;
}
```

This makes a whole extra array the same size as the input. Twice as many items means twice as much extra memory, so it is **O(n) space**.

We can do the same job with O(1) extra space by swapping items inside the original array:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[] = {1, 2, 3, 4, 5};
    int n = 5;

    for (int i = 0; i < n / 2; i++) {    // swap first with last, and so on
        int temp = a[i];                 // only one extra variable
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = temp;
    }
    for (int i = 0; i < n; i++) cout << a[i] << " ";      // 5 4 3 2 1
    cout << endl;
    return 0;
}
```

Same result, but this one works **in place**. An algorithm that uses only O(1) extra space is called an *in-place* algorithm.

## Hidden space: the call stack

Recursion looks like it uses no extra memory, but it does. Each function call that is still waiting for an answer takes a little memory on the *call stack*.

```cpp
#include <iostream>
using namespace std;

int depth = 0;
int maxDepth = 0;

long long sumTo(int n) {
    depth++;
    if (depth > maxDepth) maxDepth = depth;
    long long result = (n == 0) ? 0 : n + sumTo(n - 1);
    depth--;
    return result;
}

int main() {
    cout << sumTo(1000) << endl;         // 500500
    cout << maxDepth << endl;            // 1001
    return 0;
}
```

To add up 1 to 1000, there are 1001 calls waiting at the same time, one for each value from 1000 down to 0. The depth grows in step with *n*, so this uses **O(n) space**, even though there is no array. A loop doing the same job would need only O(1). A call stack is also limited in size, so a very deep recursion can crash a program (a *stack overflow*).

## The time and space trade-off

Often you can make an algorithm faster by spending more memory, or save memory by spending more time.

**Problem:** does a list contain any duplicate?

- **Compare every pair.** No extra memory (O(1) space), but about *n²* comparisons.
- **Remember what you have seen in a set.** One pass (about *n* steps), but the set needs O(n) space.

Neither is "right". If memory is tight, choose the first. If speed matters more, choose the second. Knowing both costs is what lets you choose.

## What counts, and what does not

- Count memory that **grows with the input**. A handful of fixed variables is O(1).
- Constants do not matter. Using 3 extra arrays of size *n* is still O(n).
- Memory used by the input itself is normally not counted as auxiliary space.

## Common mistakes

- **Forgetting recursion uses memory.** Each pending call costs stack space.
- **Counting only arrays.** A hash table, a set or a string you build also uses space.
- **Saving space at any cost.** Memory is cheap on most machines, and a clear, fast solution often beats a tricky in-place one. Choose based on the limits of your problem.

## Check yourself

A function builds a new list containing only the even numbers of an input list of size *n*. In the worst case, what is its auxiliary space?
