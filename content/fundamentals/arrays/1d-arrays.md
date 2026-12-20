---
title: 1D arrays
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An array is a collection of values of the **same type**, stored one after another under a single name. A 1D (one-dimensional) array is a simple row of values.

## Think of a row of lockers

Imagine a corridor with five lockers, numbered from 0. Each locker holds one thing, and you can find any item just by knowing its number. An array works the same way: one name for the whole row, and a number to reach each spot.

Without arrays, storing five scores would need five variables: `score1`, `score2`, `score3`, and so on. With an array, you have one name, `scores`, and a loop can go through all of them.

## Creating an array

You write the type, the name, and the **size** in square brackets. You can fill it in at the same time:

```cpp
int scores[5] = {90, 85, 70, 60, 100};
```

This makes five `int` values in a row. The size, `5`, is how many items it holds, and it cannot change afterwards.

## The key rule: counting starts at 0

Each spot in an array has an **index**, and the first index is `0`, not `1`. For an array of 5 items, the valid indexes are `0, 1, 2, 3, 4`.

| index | 0   | 1   | 2   | 3   | 4   |
| ----- | --- | --- | --- | --- | --- |
| value | 90  | 85  | 70  | 60  | 100 |

You reach an item with the name and the index in square brackets: `scores[0]` is `90`, and `scores[4]` is `100`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int scores[5] = {90, 85, 70, 60, 100};

    cout << scores[0] << endl;          // 90  (the first item)

    scores[1] = 95;                     // change the second item from 85 to 95

    int count = sizeof(scores) / sizeof(scores[0]);   // how many items: 5

    int sum = 0;
    for (int i = 0; i < count; i++) {   // go through every item
        sum += scores[i];
    }
    cout << sum << endl;                // 415
    cout << sum / 5.0 << endl;          // 83  (the average)
    return 0;
}
```

It prints `90`, `415` and `83`. The loop is the natural partner of an array: the index `i` goes from 0 up to one less than the size, and visits every item.

## Getting the number of items

`sizeof(scores)` is the size of the whole array in bytes, and `sizeof(scores[0])` is the size of one item. Dividing the first by the second gives the number of items. Here that is `20 / 4 = 5`.

## Good to know

- **Items you do not fill in become zero** when you give a list. `int a[5] = {1, 2};` gives `1 2 0 0 0`.
- **A plain `int a[5];` with no list holds junk,** just like an uninitialized variable. Give your arrays values.
- **The size must be fixed** in standard C++, a number or a `const` known before the program runs. Some compilers allow a variable size as an extra, but you should not rely on it.
- **Passing an array to a function:** the function does not know how big it is. Inside the function, `sizeof` gives the size of a pointer, not of the array. So pass the size as a second argument.

## Common mistakes

- **Going past the end.** In `int a[5]`, the index `5` does not exist. C++ does **not** stop you or show an error. It reads or writes whatever memory is there, so you may get a strange number, or the program may crash. This is one of the most common bugs.
- **Starting at 1.** The first item is `a[0]`.
- **Using `<=` in the loop** (`i <= count`), which runs one step too far.

## Check yourself

For `int a[4] = {10, 20, 30, 40};`, what are `a[2]` and `a[0] + a[3]`? Which index would be out of range?
