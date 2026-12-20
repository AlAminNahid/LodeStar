---
title: Array operations and their time complexity
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An array can do a few basic things: **access** an item, **search** for a value, **insert** a new item, **delete** an item, and **traverse** (visit everything). Each has a different cost, and the reason always comes back to one fact: **the items sit side by side with no gaps.**

## The summary

| Operation | Time | Why |
| --- | --- | --- |
| Access `a[i]` | O(1) | address = start + i × size |
| Update `a[i] = x` | O(1) | the same calculation |
| Traverse | O(n) | visit each item once |
| Search, unsorted | O(n) | may have to check every item |
| Search, sorted | O(log n) | binary search |
| Insert at the end | O(1) | if there is spare room |
| Insert at the start or middle | O(n) | everything after must shift |
| Delete from the end | O(1) | nothing moves |
| Delete from the start or middle | O(n) | everything after must shift back |

Now let us look at why each one costs what it does.

## Access and update: O(1)

Because of the address formula from the last note, the computer jumps straight to `a[i]`. Nothing depends on *n*.

## Traversal: O(n)

To visit every item, you need a loop that goes through all *n* of them.

```cpp
for (int i = 0; i < n; i++) cout << a[i] << " ";
```

## Search: O(n) or O(log n)

If the array is **not sorted**, you have no clue where a value is, so you check item after item (*linear search*). In the worst case, that is all *n* items.

If the array **is sorted**, you can use *binary search*, which halves the search area at every look, so it takes about log n steps. The price is that the array must be kept sorted.

## Insert in the middle: O(n)

This is the one that surprises people. Say the array is full of items and you want to put a new one at position 1. The array has no gaps, so you must **shift every item after that spot one place to the right** to make room.

```text
before:   [10][20][30][40][  ]        insert 99 at index 1
shift:    [10][  ][20][30][40]        everything after index 1 moves right
after:    [10][99][20][30][40]
```

Here is the code, counting the shifts:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[10] = {10, 20, 30, 40, 50};
    int size = 5;                        // five slots are in use
    int pos = 1, value = 99;
    int shifts = 0;

    for (int i = size; i > pos; i--) {   // start from the end, move items right
        a[i] = a[i - 1];
        shifts++;
    }
    a[pos] = value;
    size++;

    for (int i = 0; i < size; i++) cout << a[i] << " ";   // 10 99 20 30 40 50
    cout << endl;
    cout << shifts << endl;              // 4
    return 0;
}
```

Inserting at the **front** of an array with *n* items shifts all *n* of them. In the worst case, that is O(n). Inserting at the **end** shifts nothing, so it is O(1) (if there is room).

## Delete from the middle: O(n)

Deleting leaves a hole, and an array cannot have holes. So everything after the deleted spot shifts **left** to close the gap.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[10] = {10, 99, 20, 30, 40, 50};
    int size = 6;
    int pos = 1;                         // delete the 99
    int shifts = 0;

    for (int i = pos; i < size - 1; i++) {
        a[i] = a[i + 1];                 // move each item one place left
        shifts++;
    }
    size--;

    for (int i = 0; i < size; i++) cout << a[i] << " ";   // 10 20 30 40 50
    cout << endl;
    cout << shifts << endl;              // 4
    return 0;
}
```

## When the array is full: growing

A fixed array cannot grow. A dynamic array (like `vector`) handles a full array by:

1. getting a **new, bigger block** of memory (commonly about twice the size),
2. **copying** every item across,
3. freeing the old block.

That copy costs O(n), but it happens rarely. If the capacity doubles every time, the expensive copies become less and less frequent, and when you spread their cost across all the cheap adds, each add costs a small constant on average. This average is called **amortized O(1)**. Watch it happen:

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    size_t lastCapacity = v.capacity();
    int growths = 0;

    for (int i = 0; i < 1000000; i++) {
        v.push_back(i);
        if (v.capacity() != lastCapacity) {     // the vector had to grow
            growths++;
            lastCapacity = v.capacity();
        }
    }
    cout << growths << endl;     // about 20 on common compilers
    return 0;
}
```

One million additions caused only about 20 growths, not a million. (The exact number depends on your compiler's growth rule, but it is always small.) So `push_back` is O(1) on average, with an occasional O(n) spike.

## Why we say "worst case"

You may notice that the same operation can be cheap or expensive depending on where it happens, such as insert at the end against insert at the front. We usually quote the **worst case**, so inserting into an array is described as **O(n)**.

## What this tells us

Arrays are excellent when you **read by position a lot**, and poor when you **insert or delete in the middle a lot**. If your program inserts and deletes constantly, you should look at other structures, such as linked lists or balanced trees.

## Common mistakes

- **Treating insert as O(1).** It is O(1) only at the end. Anywhere else, items must shift.
- **Calling `vector::insert` or `erase` at the front in a loop.** Each call is O(n), so the loop becomes O(n²).
- **Forgetting to track the size.** With a fixed array, you need a variable for how many slots are really in use.

## Check yourself

An array holds 1,000 items. About how many items must shift to insert a new one at index 0? At the very end?
