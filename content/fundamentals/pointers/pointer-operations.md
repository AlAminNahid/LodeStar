---
title: Pointer operations
reviewed: 2026-12-20
reviewEveryMonths: 12
---

There are only a few things you can do with a pointer: point it at something, follow it, compare it, and move it along. The moving part, called pointer arithmetic, is what makes pointers and arrays work together.

## Think of walking along a street

You hold a house number. You can look at the house (dereference), check whether two numbers are the same house (compare), or walk to the next house along (move). The street is memory, and the houses are values sitting one after another, like the items of an array.

## The operations

| Operation | Example | What it does |
| --------- | ------- | ------------ |
| Point it somewhere | `p = &x;` | stores an address |
| Dereference | `*p` | reaches the value at that address |
| Compare | `p == q`, `p != nullptr` | asks whether two pointers hold the same address |
| Move forward or back | `p + 1`, `p - 1`, `p++` | shifts to the neighbouring item |
| Find the gap | `q - p` | how many items lie between two pointers |

You **cannot** add two pointers together or multiply a pointer. Those make no sense for addresses, and C++ rejects them.

## Pointer arithmetic moves by whole items

When you write `p + 1`, the pointer moves forward by **one item of its type**, not one byte. For an `int*`, which usually means 4 bytes, `p + 1` is the next `int`. For a `double*`, it is the next `double`. The compiler does the sums for you.

## Arrays and pointers are close friends

The name of an array can act like a pointer to its first item. So you can walk through an array with a pointer:

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {10, 20, 30, 40};

    int* p = nums;                  // p points to the first item

    cout << *p << endl;             // 10
    cout << *(p + 2) << endl;       // 30   (two items along)

    p++;                            // move to the next item
    cout << *p << endl;             // 20
    cout << p[1] << endl;           // 30   (p[1] means *(p + 1))

    int* end = nums + 4;            // just past the last item
    cout << (end - p) << endl;      // 3    (three items between p and end)
    return 0;
}
```

It prints `10`, `30`, `20`, `30` and `3`. In fact, `nums[i]` is just another way of writing `*(nums + i)`.

## Good to know

- **Brackets matter.** `*(p + 1)` is the next item. `*p + 1` is the current item's value plus one.
- **Stay inside the array.** A pointer may point to any item, or just past the last one. Going any further, then using it, is undefined behaviour.
- **An array is not exactly a pointer.** `sizeof(nums)` is the size of the whole array (16 bytes here), while `sizeof(p)` is only the size of one pointer (8 bytes).

## Common mistakes

- **Moving a pointer outside its array** and then reading or writing there.
- **Forgetting the brackets** in `*(p + 1)`.
- **Comparing pointers that point into different arrays.** The result has no useful meaning.
- **Using a null pointer.** Check `p != nullptr` first.

## Check yourself

With `int nums[4] = {10, 20, 30, 40}; int* p = nums + 1;`, what do `*p`, `*(p + 2)` and `p[-1]` give?
