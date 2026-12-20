---
title: Void (void)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

`void` means "nothing". Unlike the other types, it does not hold any value. It is used to say that something returns no result.

## Think of a doorbell

When you press a doorbell, something happens (it rings), but you do not get anything back in your hand. A function that does a job and gives nothing back is like that, and its type is `void`.

## Where you will see it

You use `void` with **functions**. A function is a named block of code that does a task. You will learn them properly in a later topic, but the idea is simple. Some functions give a value back (like a calculator giving an answer). Some just do something (like printing a message).

```cpp
#include <iostream>
using namespace std;

void sayHello() {                  // void: does a job, gives nothing back
    cout << "Hello!" << endl;
}

int add(int a, int b) {            // int: gives a whole number back
    return a + b;
}

int main() {
    sayHello();                    // prints Hello!
    cout << add(2, 3) << endl;     // prints 5
    return 0;
}
```

It prints `Hello!`, then `5`.

- `sayHello` is `void`. It prints something, but there is no answer to use afterwards.
- `add` is `int`. It hands back a number that we can print or store.

## What you cannot do

You cannot make a variable of type `void`, because there is nothing to store:

```cpp
void x;    // error
```

You also cannot store the result of a `void` function, because it has no result.

## Good to know

- You may have noticed `int main()`. The `int` means `main` returns a whole number to the system. That is why it ends with `return 0;`, where `0` means "everything went fine".
- You do not need to write `return` in a `void` function.

## Common mistakes

- **Trying to use the result of a `void` function.** For example, `int x = sayHello();` does not work.
- **Declaring a variable as `void`.**

## Check yourself

If you write a function that prints today's date on the screen, should its type be `void` or `int`? Why?
