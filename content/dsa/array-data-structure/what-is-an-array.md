---
title: What is an array?
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An **array** is a collection of items of the **same type**, stored **one after another in a single block of memory**. Each item is reached by its position number, called the **index**.

(If you have read the array note in Programming Fundamentals, this note goes deeper into *how* an array works inside the computer, because that is what makes arrays fast.)

## Think of a row of lockers

A corridor has lockers numbered 0, 1, 2, 3, and so on, all the same size, all side by side. If you know the number, you can walk straight to that locker. You do not need to open the ones before it.

An array is exactly this. The row of lockers is one block of memory, and the locker number is the index.

```text
index:    0     1     2     3     4
        ┌─────┬─────┬─────┬─────┬─────┐
value:  │ 10  │ 20  │ 30  │ 40  │ 50  │
        └─────┴─────┴─────┴─────┴─────┘
address: 1000  1004  1008  1012  1016
```

The addresses here are made-up numbers, but the pattern is real: each `int` takes 4 bytes, so the items are 4 bytes apart.

## The two rules that define an array

1. **Same type.** Every item is the same kind and the same size, so every locker is equal in size.
2. **Contiguous.** The items sit directly next to each other in memory, with no gaps.

## Why indexing is so fast

Because the items are the same size and sit side by side, the computer can calculate where any item is with one simple formula:

```text
address of item i  =  start address  +  i × size of one item
```

For `a[3]` in the picture: 1000 + 3 × 4 = 1012. One multiplication and one addition, and the computer jumps straight to the item. It does not matter whether the array holds 5 items or 5 million: the calculation is the same. This is why reading or changing `a[i]` is **O(1)**, constant time.

You can see the formula at work:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[5] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++) {
        long distance = (char*)&a[i] - (char*)&a[0];   // bytes from the first item
        cout << "a[" << i << "] = " << a[i]
             << ", starts " << distance << " bytes after a[0]" << endl;
    }
    cout << "size of one int: " << sizeof(int) << " bytes" << endl;
    return 0;
}
```

It prints:

```text
a[0] = 10, starts 0 bytes after a[0]
a[1] = 20, starts 4 bytes after a[0]
a[2] = 30, starts 8 bytes after a[0]
a[3] = 40, starts 12 bytes after a[0]
a[4] = 50, starts 16 bytes after a[0]
size of one int: 4 bytes
```

Item *i* starts exactly *i × 4* bytes after the first. (An `int` is 4 bytes on most systems.)

## Why counting starts at 0

Now the strange rule makes sense. The index is really an **offset**: how far to move from the start. The first item is *zero steps* from the start, so its index is 0. The formula `start + i × size` works for the first item only if `i` is 0.

## Creating arrays in C++

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // A fixed-size array: the size is set once and never changes
    int fixed[5] = {10, 20, 30, 40, 50};

    // A dynamic array: it can grow while the program runs
    vector<int> dynamic = {10, 20, 30};
    dynamic.push_back(40);

    cout << fixed[2] << endl;              // 30
    cout << dynamic[3] << endl;            // 40
    cout << dynamic.size() << endl;        // 4
    return 0;
}
```

- A **static (fixed) array** has its size decided up front. It cannot grow.
- A **dynamic array** can grow. C++'s `vector` is the usual choice. Behind the scenes it is still an array. When it fills up, it gets a bigger block of memory and copies everything across (you will see the cost of that in the next note).

## Arrays in the real world

- A list of student marks, or the temperature for each day of a month.
- Pixels in an image, in a row.
- Many other data structures are built on top of arrays: stacks, queues, heaps and hash tables.
- The characters of a string are stored as an array of characters.

## Common mistakes

- **Reading past the end.** For `int a[5]`, the valid indexes are 0 to 4. `a[5]` is out of range, and C++ does not stop you. You may read garbage or crash.
- **Thinking the size can change.** A fixed array stays the same size for its whole life. Use `vector` if you need it to grow.
- **Mixing types.** An array holds one type only.

## Check yourself

An `int` array starts at address 2000 and each `int` takes 4 bytes. At what address is `a[6]`?
