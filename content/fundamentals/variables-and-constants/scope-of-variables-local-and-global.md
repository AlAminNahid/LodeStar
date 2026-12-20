---
title: Scope of variables (local and global)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

The scope of a variable is the part of the program where you are allowed to use it. Outside that part, the variable does not exist as far as the computer is concerned.

## Think of rooms in a house

A note stuck on your own bedroom desk can only be read by someone in your room. A notice pinned in the hallway can be read by everyone in the house. Variables work the same way. Some are private to one small area. Others are visible everywhere.

## Local variables

A variable declared **inside** a block of code, between `{` and `}`, is a **local** variable. It can only be used inside that block, and it disappears when the block ends. A function is one kind of block.

## Global variables

A variable declared **outside** every function is a **global** variable. Any function below it can use it, and it lives for as long as the program runs.

## An example

```cpp
#include <iostream>
using namespace std;

int counter = 100;              // global: declared outside every function

void show() {                   // a function: a named block of code
    int local = 5;              // local: only exists inside show()
    cout << counter << " " << local << endl;
}

int main() {
    show();                     // prints 100 5
    {
        int inner = 7;          // local to these inner braces
        cout << inner << endl;  // prints 7
    }
    // cout << inner;           // error: inner does not exist out here
    return 0;
}
```

You will learn more about functions later. For now, just see that `show()` can use `counter` because it is global, but nothing outside `show()` can use `local`. The last commented-out line would not compile, because `inner` is gone once the braces close.

## Why scope is useful

- **Local variables keep things tidy.** Two different functions can both have a variable called `total` without clashing.
- **They protect your data.** Nothing outside can change a local variable by accident.
- **Their memory is freed** when the block ends.

## A warning about globals

Globals feel convenient, but they are risky. Any part of the program can change them, so when something goes wrong it is hard to find out who did it. A good habit is to **use local variables by default**, and use a global only when there is a real reason.

## Good to know

If a local variable has the same name as a global one, the local one wins inside its block. This is called *shadowing*, and it often causes confusion. Avoid using the same name twice.

## Common mistakes

- **Using a variable outside its block.** This causes a "not declared" error.
- **Relying on globals for everything.** The program becomes tangled as it grows.

## Check yourself

In the example above, which variables are local and which is global? Could `main()` print `local`? Why or why not?
