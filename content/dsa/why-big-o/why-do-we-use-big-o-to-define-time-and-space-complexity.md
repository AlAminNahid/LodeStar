---
title: Why do we use Big O to define time and space complexity?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

**Big O notation** is a short way of describing how an algorithm's cost *grows* as the input gets large. We use it because it gives a fair, simple comparison that does not depend on the computer, the language or the exact input.

## Think of comparing two delivery services

One courier charges 100 rupees as a flat fee, plus 1 rupee per kilometre. Another charges 5 rupees per kilometre with no fee. For a short trip of 10 km the second is cheaper. For a trip of 1,000 km, the first is far cheaper.

If you only want to know which service is better *for long journeys*, the flat fee hardly matters. What matters is the **rate of growth**: 1 per km against 5 per km. Big O keeps the rate of growth and throws away the details that stop mattering at scale.

## The problem Big O solves

Imagine describing an algorithm with an exact formula: "it takes 3n² + 5n + 2 steps." That formula is true, but it is messy, and the exact numbers depend on things such as which instructions the compiler picked.

What helps us decide between two algorithms is something simpler: *what shape does the cost have when n gets big?* Big O gives that shape.

## The three simplification rules

**1. Drop the constant multipliers.** 3n² and n² are both quadratic. A fixed multiplier changes with the machine, and it never changes the *shape*. So 3n² becomes n².

**2. Drop the smaller terms.** In 3n² + 5n + 2, when *n* is large, the n² part is so much bigger that the rest is a rounding error. So we keep only the biggest term and write **O(n²)**.

**3. Keep only the term that grows fastest.** The order from smallest to largest is 1, log n, n, n log n, n², 2ⁿ, n!.

Let us check rule 2 with numbers:

```cpp
#include <iostream>
using namespace std;

int main() {
    long long sizes[] = {10, 100, 1000, 1000000};
    for (long long n : sizes) {
        long long full = 3 * n * n + 5 * n + 2;     // the exact count
        double ratio = (double)full / (n * n);       // compare with plain n^2
        cout << "n = " << n << ":  3n^2 + 5n + 2 = " << full
             << ",  ratio to n^2 = " << ratio << endl;
    }
    return 0;
}
```

It prints:

```text
n = 10:  3n^2 + 5n + 2 = 352,  ratio to n^2 = 3.52
n = 100:  3n^2 + 5n + 2 = 30502,  ratio to n^2 = 3.0502
n = 1000:  3n^2 + 5n + 2 = 3005002,  ratio to n^2 = 3.005
n = 1000000:  3n^2 + 5n + 2 = 3000005000002,  ratio to n^2 = 3.00001
```

As *n* grows, the "+ 5n + 2" part fades away, and the whole expression settles at a steady multiple (3) of n². The shape is n², and that is what Big O reports.

## What Big O actually says

Big O gives an **upper bound** on growth. When we say an algorithm is O(n²), we mean: *for large enough inputs, its cost never grows faster than some constant times n².* In maths: there are numbers *c* and *n₀* such that the cost is at most *c × n²* for every *n* larger than *n₀*.

By default, when people write Big O they mean the **worst case**, because that is the guarantee you can rely on.

## Why it is the right tool

1. **It does not depend on the machine.** Counting steps works the same on a phone and a supercomputer.
2. **It predicts what happens as data grows.** Programs are usually tested on small data and then used on large data. Big O warns you which ones will fail.
3. **It lets you compare algorithms quickly**, without running them.
4. **It is short to say and write.** "This is O(n log n)" tells another developer a lot in a few characters.
5. **It works for both time and space.** The same notation measures steps and memory.

## It is not the whole story

Big O hides constants, and constants sometimes matter. An O(n) algorithm that does 100 operations per item can be slower than an O(n²) one with 1 operation per item, until *n* passes 100.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (long long n : {10, 100, 1000}) {
        long long linearButHeavy = 100 * n;   // O(n), but with a big constant
        long long quadraticLight = n * n;     // O(n^2), tiny constant
        cout << "n = " << n << ": 100n = " << linearButHeavy
             << ", n^2 = " << quadraticLight << endl;
    }
    return 0;
}
```

It prints:

```text
n = 10: 100n = 1000, n^2 = 100
n = 100: 100n = 10000, n^2 = 10000
n = 1000: 100n = 100000, n^2 = 1000000
```

For small inputs, n² is cheaper. They meet at *n* = 100, and after that the linear algorithm wins, by more and more. Big O is about what happens in the long run.

So remember that:

- For small, fixed-size inputs, a simple algorithm with a worse Big O can be the right choice.
- Two algorithms with the same Big O can still differ in speed by a large constant.
- Real performance also depends on memory access patterns, which Big O does not describe.

## Big O has relatives

You may also read about two other notations:

- **Big Omega, Ω(...)**: a *lower* bound. "The cost is at least this."
- **Big Theta, Θ(...)**: a *tight* bound. "The cost grows exactly like this, from above and below."

Big O is the one used most in everyday talk, and it is the one to learn first.

## Quick rules for reading code

- **Statements one after another:** add them, and keep the biggest. O(n) followed by O(n²) is O(n²).
- **A loop inside a loop:** multiply them.
- **Different inputs:** use different letters, such as O(n + m) or O(n × m).
- **Halving or doubling:** that is a log n.

## Common mistakes

- **Keeping the constants,** such as writing O(3n). Write O(n).
- **Keeping the small term,** such as writing O(n² + n). Write O(n²).
- **Treating Big O as exact running time.** It describes growth, not seconds.
- **Forgetting that O(1) can still be slow,** if the fixed amount of work is large.

## Check yourself

Simplify each into a single Big O: **(a)** 5n + 20, **(b)** 2n² + 100n, **(c)** n + n log n.
