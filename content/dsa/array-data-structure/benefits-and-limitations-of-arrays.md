---
title: Benefits and limitations of arrays
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Arrays are the simplest and most widely used data structure. Almost every strength and every weakness they have comes from the same two facts: the items are **the same size** and they sit **side by side** in memory.

## Think of a row of seats

A cinema row is a good picture of an array. You can walk straight to seat 17 without counting the others, and everyone in the row is easy to see at once. But the row has a fixed number of seats. You cannot squeeze one more person in the middle without asking everyone after them to shift along, and you cannot add seats to the row if the wall is in the way.

## The benefits

### 1. Instant access by index

Reading or writing `a[i]` takes constant time, O(1), for any position, because the address is calculated directly. This is the biggest strength of arrays.

### 2. Simple and easy to use

An array needs no extra machinery. It is built into the language, easy to understand, and easy to loop over.

### 3. Memory-efficient

Items are stored back to back, and nothing else is stored with them. There is no pointer, link or label attached to each item. For a million `int` values, an array uses about 4 MB, almost exactly what the numbers need.

### 4. Cache-friendly

This is a quieter but very important benefit. A computer does not fetch memory one byte at a time. When it reads one item, it loads a whole nearby chunk (a *cache line*) into a fast, small memory called the cache. In an array, the next items are right there, so going through an array in order is very fast, because the next item is usually already loaded. Structures whose items are scattered around memory, like linked lists, miss this advantage.

### 5. A good base for other structures and algorithms

Stacks, queues, heaps and hash tables are often built on arrays. And if the array is sorted, binary search finds an item in O(log n).

## The limitations

### 1. A fixed size

A plain array's size is set when it is created. If you guess too small, you run out of room. If you guess too big, you waste memory. A dynamic array like `vector` fixes this, but resizing means allocating a new block and copying everything.

### 2. Slow insert and delete in the middle

Because there can be no gaps, adding or removing an item anywhere but the end means shifting everything after it: O(n).

### 3. Needs one big continuous block of memory

To hold a million items, the computer must find a million items' worth of **free space in one piece**. A fragmented memory may have enough space in total but not in one block.

### 4. Only one type

Every item must be the same type. You cannot put an `int`, a name and a date in one array. (A `struct` or `class` can bundle them together, and then you have an array of those.)

### 5. Searching is slow if the data is unsorted

Finding a value in an unsorted array means checking items one by one, which is O(n). Keeping it sorted makes searching fast, but then inserting costs more.

### 6. Wasted space

When you over-allocate for safety, the unused slots still take memory. A `vector` also usually holds spare capacity so that it does not have to grow too often.

## Seeing the cost of shifting

This program puts 100,000 numbers into a `vector`, always inserting at the **front**, and counts how many existing items each insertion has to move out of the way.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int n = 100000;
    long long moved = 0;

    vector<int> v;
    for (int i = 0; i < n; i++) {
        moved += v.size();              // every item already inside must shift one place
        v.insert(v.begin(), i);
    }

    cout << moved << endl;              // 4999950000
    return 0;
}
```

Adding 100,000 numbers at the front moved almost **five billion** items, because each new number pushed all the earlier ones along. (Adding the same numbers at the **end** with `push_back` moves none of them.) That is an O(n) insert repeated *n* times, which makes O(n²): the total is exactly 0 + 1 + 2 + ... + 99,999.

## At a glance

| Benefit | Limitation |
| --- | --- |
| O(1) access by index | Fixed size (for plain arrays) |
| Simple, built into the language | Slow insert and delete in the middle |
| No extra memory per item | Needs one continuous block of memory |
| Cache-friendly, fast to loop over | Only one type of item |
| Base for stacks, queues, heaps, hash tables | Unsorted search is O(n) |

## Common mistakes

- **Choosing an array for data that is edited all the time in the middle.** The shifting adds up quickly.
- **Assuming arrays are "slow" because insertion is slow.** For reading and looping, they are among the fastest structures.
- **Ignoring the memory block requirement** for extremely large arrays.

## Check yourself

Why does a linked list, where each item stores the location of the next item, use more memory per item than an array?
