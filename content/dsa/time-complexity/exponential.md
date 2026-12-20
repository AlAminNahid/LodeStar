---
title: Exponential, O(2ⁿ)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **exponential**, written **O(2ⁿ)**, when the work **doubles every time the input grows by just one**. It starts small and then explodes. Such algorithms are only usable for very small inputs.

## Think of a chain letter

You send a letter to 2 friends, and each of them must send it to 2 more, and so on.

- After 1 round: 2 people.
- After 2 rounds: 4.
- After 10 rounds: 1,024.
- After 20 rounds: 1,048,576.
- After 30 rounds: over a billion.

Every extra round **doubles** everything that came before. That is exponential growth. Compare it with quadratic growth, where adding one item adds a modest amount of work. Here, adding one item *multiplies* the work by 2.

## Subsets: why exponential problems appear

Say you have *n* items, and you want to look at **every possible subset** (every possible group you can pick, including none and all). For each item you have 2 choices: take it or leave it. So there are 2 × 2 × ... × 2 (*n* times) = **2ⁿ** subsets.

```cpp
#include <iostream>
using namespace std;

int main() {
    int items[] = {1, 2, 3};
    int n = 3;

    // Each number from 0 to 2^n - 1 describes one subset:
    // bit i tells us whether to take item i.
    for (int mask = 0; mask < (1 << n); mask++) {
        cout << "{ ";
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) cout << items[i] << " ";
        }
        cout << "}" << endl;
    }
    return 0;
}
```

It prints all 8 subsets of three items:

```text
{ }
{ 1 }
{ 2 }
{ 1 2 }
{ 3 }
{ 1 3 }
{ 2 3 }
{ 1 2 3 }
```

Add one more item, and there are 16. With 20 items there are 1,048,576, and with 40 items there are over a *trillion*.

## Naive Fibonacci: exponential by accident

Fibonacci numbers are 1, 1, 2, 3, 5, 8, ... where each is the sum of the previous two. The direct translation into code is short and elegant, but it recalculates the same values again and again.

```cpp
#include <iostream>
using namespace std;

long long calls = 0;

long long fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int tests[] = {10, 20, 30};
    for (int n : tests) {
        calls = 0;
        long long result = fib(n);
        cout << "fib(" << n << ") = " << result << ", calls: " << calls << endl;
    }
    return 0;
}
```

It prints:

```text
fib(10) = 55, calls: 177
fib(20) = 6765, calls: 21891
fib(30) = 832040, calls: 2692537
```

Going from 10 to 30 means the input grew by 20, and the number of calls grew by about **15,000 times**. Strictly, this particular function grows like about 1.6ⁿ instead of 2ⁿ, but it is the same kind of explosion, and it is bounded above by O(2ⁿ). It is usually called exponential.

Each call splits into two more calls, so the calls form a tree that doubles in width at every level, and most of the branches repeat work already done. If you *remember* the answers you have already found (this is called **memoization**, or dynamic programming), the same problem needs only about *n* steps. This is one of the most important ideas in algorithms: spotting repeated work and removing it can turn exponential into linear.

## How fast does it grow?

| n | 2ⁿ |
| --- | --- |
| 10 | 1,024 |
| 20 | 1,048,576 |
| 30 | 1,073,741,824 |
| 40 | about 1.1 trillion |
| 50 | about 1.1 quadrillion |

Even on a computer doing a billion steps a second, *n* = 50 would take over 10 days, and *n* = 100 would take longer than the age of the universe. Adding a faster computer barely helps: a machine that is 1,000 times faster lets you solve only about 10 more items.

## Where you meet O(2ⁿ)

- Checking **every subset** of a set (brute force).
- Naive recursive solutions that branch into two calls without remembering results.
- Some puzzle-solving by trying every combination.

## What to do about it

- **Remember repeated work** with memoization or dynamic programming.
- **Cut off bad branches early** (this is called *backtracking* or *pruning*).
- Accept that for a few special hard problems, exponential is the best known approach, and keep *n* small.

## Common mistakes

- **Trusting a recursive solution because it is short.** Count how many calls it makes.
- **Testing only on small inputs.** An exponential solution can look instant at *n* = 20 and never finish at *n* = 50.
- **Mixing up 2ⁿ and n².** In n², the *n* is the base. In 2ⁿ, the *n* is the exponent, and that makes all the difference.

## Check yourself

If an exponential algorithm takes 1 second for *n* = 30, about how long will it take for *n* = 33?
