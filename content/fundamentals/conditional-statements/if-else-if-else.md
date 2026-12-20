---
title: if, else if, else
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A conditional statement lets a program make a decision. It runs some code only when a condition is true, and can run different code when it is not. The tools for this are `if`, `else if` and `else`.

## Think of choosing what to wear

"**If** it is raining, take an umbrella. **Otherwise, if** it is very sunny, wear a hat. **Otherwise**, just go." You check the weather, and you do only one of those things. A program makes decisions in exactly the same way.

Up to now, our programs ran every line, from top to bottom. With `if`, the program can choose which lines to run.

## The simplest form: if

```cpp
if (age >= 18) {
    cout << "You can vote." << endl;
}
```

The condition goes in round brackets. It must give `true` or `false`, which you already know how to make using comparisons like `age >= 18`. The code inside the curly brackets `{ }` runs **only** if the condition is true. If it is false, the program skips it.

## Adding else

`else` is the "otherwise" part. It runs when the condition is false:

```cpp
if (age >= 18) {
    cout << "Adult" << endl;
} else {
    cout << "Minor" << endl;
}
```

Exactly one of the two blocks runs, never both and never neither.

## Many choices: else if

When there are more than two possibilities, add `else if`. The program checks them from top to bottom, and **stops at the first one that is true**:

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 72;

    if (score >= 90) {
        cout << "Grade A" << endl;
    } else if (score >= 75) {
        cout << "Grade B" << endl;
    } else if (score >= 50) {
        cout << "Grade C" << endl;
    } else {
        cout << "Fail" << endl;
    }
    return 0;
}
```

This prints `Grade C`. Here is how: `72 >= 90` is false, so move on. `72 >= 75` is false, so move on. `72 >= 50` is true, so print `Grade C`, and skip everything else. The final `else` catches whatever none of the conditions matched.

## The order matters

Because the first true condition wins, the order of the checks is important. If you put `score >= 50` first, then a score of 95 would land there and print `Grade C`, since 95 is also at least 50. Put the most specific checks first.

## Good to know

- **Use curly brackets every time,** even for a single line. It prevents mistakes when you add more lines later.
- **Indent the code inside** the brackets, so you can see the structure at a glance.
- **You can put an `if` inside another `if`.** This is called nesting. It is fine, but deep nesting becomes hard to read.
- **Use `&&` and `||`** to combine conditions: `if (age >= 18 && hasTicket)`.

## Common mistakes

- **Using `=` instead of `==`.** `if (x = 5)` does not compare. It stores 5 into `x`, and 5 counts as true, so the block always runs. Your compiler may warn you about it.
- **A semicolon after the condition.** `if (x > 5);` ends the `if` with nothing inside. The block below it then runs every time.
- **Leaving out the brackets** and expecting two lines to belong to the `if`. Without brackets, only the first line does.

## Check yourself

Write an `if`, `else if`, `else` chain that prints `Hot` if `temp` is above 30, `Warm` if it is above 20, and `Cold` otherwise. What does it print when `temp` is 25?
