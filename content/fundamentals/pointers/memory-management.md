---
title: Memory management
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Memory management is about asking the computer for memory while your program runs, and giving it back when you are done. In C++, pointers, together with `new` and `delete`, are how you do it by hand.

## Think of a desk and a warehouse

Your program has two main places to keep data:

- **The stack** is like your desk. It is small and fast, and tidy. Local variables live here, and they are cleared away automatically when their function ends.
- **The heap** is like a big warehouse. It is large, and things stay there until you decide to remove them. You rent space with `new` and you must hand it back with `delete`.

Until now, all your variables were on the desk. The warehouse is for data whose size or lifetime you cannot know in advance.

## new and delete

- `new` asks for memory on the heap, and gives you a **pointer** to it.
- `delete` gives that memory back.

```cpp
int* p = new int(42);     // rent space for one int, holding 42
cout << *p << endl;       // 42
delete p;                 // give the space back
p = nullptr;              // so p does not point at freed memory
```

For many values, use the array forms `new[]` and `delete[]`. This is useful because the size can be decided while the program runs, which an ordinary array cannot do:

```cpp
int n = 5;
int* arr = new int[n];    // n is only known at run time
// ... use arr[0] to arr[4] ...
delete[] arr;             // arrays are freed with delete[]
```

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = new int(42);
    cout << *p << endl;             // 42
    delete p;
    p = nullptr;

    int n = 5;
    int* squares = new int[n];
    for (int i = 0; i < n; i++) {
        squares[i] = i * i;         // 0 1 4 9 16
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += squares[i];
    }
    cout << total << endl;          // 30
    delete[] squares;
    squares = nullptr;
    return 0;
}
```

It prints `42`, then `30`.

## The golden rule

**Every `new` needs exactly one matching `delete`.** Use `delete` for something made with `new`, and `delete[]` for something made with `new[]`.

## What goes wrong

- **Memory leak.** You forget to `delete`. The memory stays rented until the program ends. In a program that runs for hours, leaks keep growing and can use up all the memory.
- **Dangling pointer.** You `delete` something, but keep using the pointer. It now points to space that is no longer yours, and using it is undefined behaviour. Setting the pointer to `nullptr` after `delete` helps you notice.
- **Double delete.** Deleting the same memory twice can crash the program. Deleting a `nullptr` is safe and does nothing.
- **Mixing `delete` and `delete[]`.** Use the one that matches how you allocated.

## The modern advice

Doing this by hand is error-prone, so modern C++ avoids raw `new` and `delete` when it can:

- **`std::vector`** is a resizable array that looks after its own memory.
- **Smart pointers**, such as `std::unique_ptr`, free their memory automatically when they are no longer needed.

You still need to understand `new`, `delete` and the heap, because they explain what those tools do for you, and you will meet them in older code.

## Good to know

- Memory on the stack is freed automatically when a function ends. Only heap memory needs your attention.
- The stack is small. Very large data belongs on the heap.

## Common mistakes

- **Forgetting `delete`,** which leaks memory.
- **Using a pointer after deleting it.**
- **Using `delete` on an array** instead of `delete[]`.

## Check yourself

What is a memory leak, and which line would fix this? `int* p = new int(7);` followed by the end of the program, with no other lines.
