---
title: Pointers and functions
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Passing a pointer to a function gives the function the **address** of your variable, so it can change the original. It is also how functions receive arrays.

## Think of giving someone your address

If you give a friend a photocopy of your notes, they can only scribble on the copy. But if you give them your address, they can visit and change the real thing. That is what passing a pointer does.

You already saw one way to change the original, passing by reference with `&`. A pointer does the same job in a more explicit way, and it is the only way in C.

## Passing a pointer

The function takes a pointer as its parameter. The caller sends the address of the variable using `&`. Inside the function, `*` follows the pointer to the real variable:

```cpp
void addOne(int* p) {
    *p = *p + 1;       // change the value at that address
}

int n = 5;
addOne(&n);            // send the address of n; now n is 6
```

## A classic example: swapping two values

A function cannot swap two ordinary parameters, because it only has copies. With pointers, it swaps the real variables:

```cpp
#include <iostream>
using namespace std;

void swapValues(int* a, int* b) {
    int temp = *a;      // keep a copy of what a points to
    *a = *b;            // put b's value into a's variable
    *b = temp;          // put the saved value into b's variable
}

int sum(const int* items, int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += items[i];
    }
    return total;
}

int main() {
    int x = 3, y = 7;
    swapValues(&x, &y);
    cout << x << " " << y << endl;     // 7 3

    int nums[3] = {1, 2, 3};
    cout << sum(nums, 3) << endl;      // 6
    return 0;
}
```

It prints `7 3`, then `6`.

## Arrays and functions

When you pass an array to a function, what really goes in is a **pointer to the first item**. The array is not copied. That is fast, but it has two consequences:

- The function **can change** the original array's items.
- The function does **not know the size**, so you pass the size as a separate argument, like `size` above.

Writing the parameter as `const int* items` promises that the function will only read the items, not change them.

## Pointer or reference?

| | Pointer (`int* p`) | Reference (`int& r`) |
| --- | ------------------ | -------------------- |
| Can be null | yes | no |
| Can point elsewhere later | yes | no |
| How you use it | `*p` | just `r` |

For simple "change this variable" jobs in C++, a reference is neater. Use a pointer when the value might be missing (`nullptr`), or when working with arrays or older code.

## A function that may get nothing

Because a pointer can be null, a function that accepts one should check it:

```cpp
void addOne(int* p) {
    if (p == nullptr) return;     // nothing to do
    *p = *p + 1;
}
```

## One serious warning

Never **return** the address of a local variable. When the function ends, its local variables are gone, and the pointer would aim at memory that is no longer yours. Your compiler usually warns about this.

## Common mistakes

- **Forgetting the `&`** when calling, or the `*` inside the function.
- **Forgetting to pass the size** of an array.
- **Returning a pointer to a local variable.**
- **Following a null pointer.**

## Check yourself

Why can `swapValues(int* a, int* b)` swap your variables, while a version with `int a, int b` cannot?
