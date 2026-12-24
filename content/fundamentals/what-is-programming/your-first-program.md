---
title: Your first C++ program
reviewed: 2026-12-25
reviewEveryMonths: 12
---

By tradition, the first program you write just shows `Hello, World!` on the screen. It is small, and it proves your setup works.

## The program

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
```

It prints:

```text
Hello, World!
```

## What each line does

- `#include <iostream>` brings in the tools for input and output.
- `using namespace std;` lets you write `cout` instead of `std::cout`.
- `int main()` is where the program starts. Every C++ program has one `main`.
- `{ }` hold the instructions that belong to `main`.
- `cout << "Hello, World!" << endl;` prints the text and moves to a new line.
- `return 0;` tells the computer the program finished without a problem.

## How to run it

You can use any online C++ compiler to start, with nothing to install. To run it on your own computer, save it as `hello.cpp` and use:

```bash
g++ hello.cpp -o hello
./hello
```

## Common mistakes

- **Forgetting the `;`** at the end of an instruction.
- **Forgetting the quotes** around text.
- **Wrong capital letters.** C++ treats `cout` and `Cout` as different words.

## Check yourself

Change the program so it prints your name on one line and your city on the next.
