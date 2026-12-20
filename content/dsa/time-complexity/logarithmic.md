---
title: Logarithmic, O(log n)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An algorithm is **logarithmic**, written **O(log n)**, when it cuts the problem down by a constant fraction, usually *half*, at every step. Because of that, even enormous inputs need only a handful of steps.

## Think of guessing a number

I think of a number from 1 to 100 and you must guess it. After each guess I tell you "higher" or "lower".

The clever way is to always guess the middle:

- Guess 50. "Higher." Now only 51 to 100 remain.
- Guess 75. "Lower." Now 51 to 74 remain.
- Guess 62. "Higher." Now 63 to 74 remain...

Every guess throws away **half** of what is left. You will always find the number in **7 guesses or fewer**, even though there were 100 possibilities. If I said the range was 1 to 1,000,000, you would need only about **20**.

Another picture is a **phone book** (or a dictionary). To find a name, you open it near the middle, see whether your name comes before or after, then discard half the book and repeat.

## What is a logarithm?

A logarithm answers this question: *"How many times can I halve a number before I reach 1?"*

- 8 → 4 → 2 → 1. That is **3 halvings**, so log₂(8) = 3.
- 16 → 8 → 4 → 2 → 1. That is **4**, so log₂(16) = 4.
- 1,000 needs about **10** halvings, and 1,000,000 needs about **20**.

It is the opposite of doubling. If doubling grows things quickly, halving shrinks them quickly.

| n | log₂(n), roughly |
| --- | --- |
| 8 | 3 |
| 1,000 | 10 |
| 1,000,000 | 20 |
| 1,000,000,000 | 30 |

A billion items, and only about 30 steps. That is why logarithmic algorithms feel almost like O(1) in practice.

## Binary search: the classic example

**Binary search** finds an item in a **sorted** array by checking the middle and discarding the half that cannot contain the answer. Here we count the steps it takes.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& v, int target, int& steps) {
    int low = 0, high = (int)v.size() - 1;
    steps = 0;
    while (low <= high) {
        steps++;
        int mid = low + (high - low) / 2;
        if (v[mid] == target) return mid;       // found it
        if (v[mid] < target) low = mid + 1;     // throw away the left half
        else high = mid - 1;                    // throw away the right half
    }
    return -1;                                  // not found
}

int main() {
    vector<int> small = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int steps;
    cout << binarySearch(small, 23, steps) << endl;   // 5  (23 is at index 5)
    cout << steps << endl;                            // 3  (found after 3 looks)

    // Now the worst case: search for a value that is NOT there.
    int sizes[] = {1000, 1000000};
    for (int n : sizes) {
        vector<int> v(n);
        for (int i = 0; i < n; i++) v[i] = i;           // sorted: 0, 1, 2, ...
        binarySearch(v, n, steps);                      // n is bigger than every item
        cout << n << " items -> " << steps << " steps" << endl;
    }
    return 0;
}
```

It prints:

```text
5
3
1000 items -> 10 steps
1000000 items -> 20 steps
```

The value 23 sits at index 5, and it is found after only 3 looks. For a missing value, one thousand items need 10 looks and a million items need only 20. Going from a thousand to a million items (1,000 times more data) added just 10 steps. For a billion items it would be about 30 steps.

**Important:** binary search only works if the data is **sorted** and you can jump straight to the middle (as you can in an array). On unsorted data, "discard half" would be a guess.

## The same pattern in simple loops

Any loop where the counter is *multiplied* or *divided* each time, instead of going up by one, is logarithmic:

```cpp
for (int i = 1; i < n; i *= 2) { ... }     // i = 1, 2, 4, 8, ...   runs about log n times
while (n > 1) { n /= 2; ... }              // n = 16, 8, 4, 2, 1    runs about log n times
```

Compare this with `for (int i = 0; i < n; i++)`, which runs *n* times.

## Where else you will see O(log n)

- Searching in a **balanced binary search tree**, where each step goes down one level.
- Looking up an item in a `std::set` or `std::map`.
- Working with the digits of a number: a number *n* has about log₁₀(n) digits.
- Finding where something belongs in a sorted list.

## What about the base of the log?

You may wonder whether it is log base 2, base 10 or something else. In Big O it **does not matter**. Changing the base only multiplies the answer by a fixed number, and Big O ignores fixed multipliers. So we just write O(log n).

## Common mistakes

- **Using binary search on unsorted data.** It may skip the answer completely.
- **Off-by-one errors** in `low`, `high` and `mid`. A common one is writing `(low + high) / 2`, which can overflow for very large numbers. `low + (high - low) / 2` is safer.
- **Forgetting the cost of sorting.** Binary search is fast, but sorting the data first costs more (usually O(n log n)). It pays off when you search many times.

## Check yourself

If a sorted list doubles from 1,000,000 to 2,000,000 items, how many *extra* steps does binary search need?
