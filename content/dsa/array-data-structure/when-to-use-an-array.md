---
title: When to use an array?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Choose an array when you mostly **read, update and loop over items by position**, and you do not insert or delete in the middle very often. In real programs that covers a large share of everyday work.

## Think of a seating chart

A seating chart for a class has 30 desks, numbered 1 to 30. You mostly ask questions like "Who sits at desk 12?" and "Go through everyone in order." The chart rarely changes in the middle. An array is a perfect fit for that kind of job.

## Use an array when...

### 1. You need fast access by position

If your program keeps asking "what is the *i*-th item?", the array answers in O(1).

### 2. You know the size in advance, or it changes only at the end

The days of the week (7), the months (12), the squares of a chess board (64), the letters of the alphabet (26). When the size is fixed or the data only grows by adding to the end, arrays (or `vector`) are ideal.

### 3. You loop over all the items often

Totals, averages, finding the largest, printing. Arrays are very quick to traverse because of the cache-friendly memory layout.

### 4. You need a compact, low-overhead structure

Large amounts of numbers, pixels or sensor readings are best stored in arrays, because there is no wasted space per item.

### 5. You want to use the index as a key

When your "keys" are small whole numbers, the array **is** the lookup table. A classic example is counting letters:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "banana";
    int count[26] = {0};                    // one counter for each letter a..z

    for (char c : word) {
        count[c - 'a']++;                   // 'a' -> 0, 'b' -> 1, ... 'z' -> 25
    }

    for (int i = 0; i < 26; i++) {
        if (count[i] > 0) {
            cout << (char)('a' + i) << ": " << count[i] << endl;
        }
    }
    return 0;
}
```

It prints:

```text
a: 3
b: 1
n: 2
```

Here the letter itself picks the slot, so every update is O(1), and counting a word of *n* letters takes O(n) in total. This "frequency array" trick appears in many practice problems, such as checking anagrams.

### 6. The data is sorted and you search it a lot

A sorted array supports binary search, which finds a value in O(log n). It works beautifully when the data rarely changes and is searched often, such as a fixed list of words or prices.

### 7. You are representing a table or grid

Images, game boards, matrices and spreadsheets are naturally 2D arrays (see the multi-dimensional array note).

## Think twice when...

| Situation | A better fit |
| --- | --- |
| You keep inserting or deleting in the **middle** or at the **front** | linked list, or `deque` for the front and back |
| You look things up by **name or any key**, not by a small integer | hash table (`unordered_map`) |
| You need items **always kept in order** while adding new ones | balanced tree (`set`, `map`) |
| You must always take the **newest** or the **oldest** first | stack or queue |
| The **size is unknown** and may change a lot | `vector` (a dynamic array), not a fixed one |
| Items are of **different types** | an array of `struct` or `class` objects |

## A quick decision guide

Ask these questions in order:

1. Do I mostly access items **by position** or loop over them? → **Array.**
2. Is the size unknown, but it grows by adding at the end? → **`vector`.**
3. Do I search by something other than position? → **Hash table.**
4. Do I add and remove in the middle all the time? → **Linked list** or another structure.

## A word on `vector` and plain arrays

In C++, for most day-to-day work, `vector` is the best choice. It *is* an array underneath, so you keep the O(1) access and cache benefits, and it grows for you and keeps track of its own size. Use a plain fixed array when the size is truly fixed and small, or in competitive programming for speed and simplicity.

## Common mistakes

- **Using an array "because it's what I know"** for data that is edited in the middle all the time.
- **Allocating a huge array "just in case".** Use a `vector` and let it grow.
- **Using a hash table when a small array would do.** If your keys are small numbers (like 0 to 25 or 0 to 100), a plain array is simpler and faster.

## Check yourself

You must count how many times each digit (0 to 9) appears in a long number. What structure would you pick, and how big is it?
