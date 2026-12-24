---
title: What is a program?
reviewed: 2026-12-25
reviewEveryMonths: 12
---

A program is a list of instructions that a computer follows to do a task. **Programming** is the work of writing those instructions.

The apps on your phone, the websites you visit and the software in a washing machine are all programs.

## Think of a recipe

A recipe tells a cook what to do, one step at a time. A program does the same for a computer.

The difference is that a cook can guess. If a recipe forgets to say "switch on the stove", the cook still does it. A computer never guesses. It does exactly what is written, in the order it is written.

## A small example

Here are the instructions for greeting someone, in plain words:

1. Ask for the person's name.
2. Remember the name.
3. Say hello, followed by the name.

And here is the same thing in C++:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cout << "What is your name? ";   // step 1: ask
    cin >> name;                     // step 2: remember
    cout << "Hello, " << name;       // step 3: say hello
    return 0;
}
```

Do not worry about the symbols yet. Notice that each plain step became a line of code.

## Why we need programmers

A computer is very fast but has no ideas of its own. Someone has to decide what it should do and spell out every step. That someone is the programmer.

## Common mistakes

- **Thinking programming means memorising code.** The main skill is working out the steps. You can look up how to write them.
- **Assuming the computer knows what you meant.** It only knows what you wrote.

## Check yourself

Write the instructions for brushing your teeth, as if for someone who does only what you say. Which steps did you nearly forget?
