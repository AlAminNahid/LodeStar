---
title: Pseudocode
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Pseudocode is a way of writing the steps of a solution in plain, simple language that looks a little like code, but is not any real programming language. A computer cannot run it. It is only for people.

## Think of a recipe

A recipe says "boil the water", "add the tea bag", "wait two minutes". It is clear and in order, but it is not written in any special language. Pseudocode is that, for programs.

It sits between a plain sentence and real code. It is more exact than a sentence, but you do not have to worry about commas, brackets or spelling rules. That makes it quick to write and easy to change.

## An example

> Read two numbers and print the larger one.

In pseudocode:

```
START
  READ a, b
  IF a is greater than b THEN
    largest = a
  ELSE
    largest = b
  END IF
  PRINT largest
END
```

You can read it like English, and still it is exact enough to turn into code. Here is the same thing in C++:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;            // READ a, b
    int largest;
    if (a > b) {              // IF a is greater than b
        largest = a;
    } else {                  // ELSE
        largest = b;
    }
    cout << largest << endl;  // PRINT largest
    return 0;
}
```

If the user types `3 7`, the program prints `7`. Notice how each line of pseudocode matches a line of the code.

## Simple rules to follow

- **One step per line.** Do not squeeze two actions into one line.
- **Use clear action words.** `READ`, `PRINT`, `IF`, `ELSE` and `SET` are common choices.
- **Indent what belongs inside.** The lines inside an `IF` are pushed to the right, so you can see what is inside it.
- **Mark where things end.** Use `END IF` and `END` so nothing is left open.
- **Do not use a real language's syntax.** There are no semicolons or curly brackets.

There is no single official format. Different people write it slightly differently, and that is fine. What matters is that anyone can follow it.

## Flowchart or pseudocode?

They show the same idea in two ways.

- A **flowchart** is a picture. It is great for seeing the path and the decisions at a glance.
- **Pseudocode** is text. It is faster to write and much closer to the final code.

Many programmers use pseudocode day to day, and draw a flowchart when the logic is tricky or when they need to explain it to someone.

## Common mistakes

- **Writing real code and calling it pseudocode.** If it only works in one language, it is not pseudocode.
- **Being too vague.** "Do the calculation" does not tell you what to calculate.
- **Skipping the indentation.** Without it, you cannot see which lines belong to the `IF`.

## Check yourself

Write pseudocode for this: "Read a person's age and print Adult if it is 18 or more, otherwise print Minor." Then check that each line is one clear step.
