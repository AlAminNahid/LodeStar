---
title: Factorial, O(n!)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **factorial time**, written **O(n!)**, when its work grows like *n* × (*n* − 1) × (*n* − 2) × ... × 1. It is the slowest of the common growth rates, and it grows even faster than exponential. It usually appears when you try **every possible ordering** of the items.

## What is n! ?

The **factorial** of *n*, written *n!*, is the product of all whole numbers from 1 to *n*.

- 3! = 3 × 2 × 1 = 6
- 4! = 4 × 3 × 2 × 1 = 24
- 5! = 120
- 10! = 3,628,800

## Think of seating guests

You have *n* guests and *n* chairs in a row. How many different seating plans are there?

- The first chair can take any of *n* guests.
- The second chair can take any of the remaining *n − 1*.
- The third chair, any of the remaining *n − 2*, and so on.

That multiplies out to *n!*. With 3 guests (call them A, B, C) there are 6 plans: ABC, ACB, BAC, BCA, CAB, CBA. With 10 guests there are already 3.6 million, and with 20 guests, more than two quintillion.

An ordering of items is called a **permutation**. If an algorithm has to try every permutation, it is O(n!).

## Counting permutations in code

C++ has a helper, `next_permutation`, that steps through every ordering of a sorted list.

```cpp
#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

int main() {
    // Every ordering of three letters
    vector<char> letters = {'A', 'B', 'C'};
    do {
        for (char c : letters) cout << c;
        cout << " ";
    } while (next_permutation(letters.begin(), letters.end()));
    cout << endl;                               // ABC ACB BAC BCA CAB CBA

    // How many orderings for bigger lists?
    for (int n = 4; n <= 10; n += 2) {
        vector<int> v(n);
        for (int i = 0; i < n; i++) v[i] = i;
        long long count = 0;
        do {
            count++;
        } while (next_permutation(v.begin(), v.end()));
        cout << n << " items -> " << count << " orderings" << endl;
    }
    return 0;
}
```

It prints:

```text
ABC ACB BAC BCA CAB CBA
4 items -> 24 orderings
6 items -> 720 orderings
8 items -> 40320 orderings
10 items -> 3628800 orderings
```

Going from 8 items to 10 means just two more items, but 90 times as many orderings.

## How fast does it grow?

| n | n! |
| --- | --- |
| 5 | 120 |
| 10 | 3,628,800 |
| 15 | about 1.3 trillion |
| 20 | about 2.4 quintillion |
| 25 | about 1.6 × 10²⁵ |

Compare *n* = 20 in other growth rates: 2²⁰ is about a million, but 20! is more than **two quintillion**. A factorial algorithm is usable only up to roughly *n* = 10 to 12.

## The travelling salesman

A famous example: a salesman must visit *n* cities exactly once each and return home, using the shortest total route. The brute-force method tries every order of visiting the cities, which is about (*n − 1*)! routes. For 15 cities that is already tens of billions of routes. This problem is so hard that people use clever *approximate* methods that find a very good route quickly instead of trying them all.

## Where you meet O(n!)

- Brute force over **all permutations** (orderings).
- The brute-force travelling salesman problem.
- Some puzzle and scheduling problems where the order of choices matters, if solved by trying everything.

## What to do about it

- **Don't brute-force** unless *n* is tiny.
- **Prune early.** If a partial ordering is already worse than the best found, stop exploring it (backtracking).
- **Use a smarter exact method.** Dynamic programming can bring the travelling salesman problem from about n! down to about n² × 2ⁿ, which is still exponential but much smaller.
- **Use an approximation or a heuristic** when a "very good" answer is enough.

## The whole ladder

From fastest to slowest:

**O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)**

Anything up to O(n log n) is considered comfortable. O(n²) is acceptable for small inputs. Exponential and factorial are only for very small *n*, or when no faster method is known.

## Common mistakes

- **Mistaking the factorial sign for an exclamation.** In O(n!), it is the product 1 × 2 × ... × n.
- **Thinking a faster computer fixes it.** Adding one more item multiplies the work by *n*, so any speed-up is swallowed immediately.
- **Not noticing that "try every order" is factorial.** If a solution says "try all arrangements", count them before you run it.

## Check yourself

How many different orders can 5 people stand in a queue? And how many for 6?
