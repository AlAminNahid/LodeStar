---
title: Loop control statements
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Loop control statements change how a loop runs from the inside. The two you need are `break`, which stops the loop completely, and `continue`, which skips the rest of the current round.

## Think of looking through a box of keys

You try keys one by one on a door. When one **opens** the door, you stop trying, and you do not check the rest. That is `break`. If a key is clearly **rusty**, you throw it aside and go straight to the next one, without trying it. That is `continue`.

## break: leave the loop now

`break` ends the loop immediately, and the program carries on with the code after it. It is useful when you have found what you were looking for, and there is no point continuing.

## continue: skip to the next round

`continue` stops the current round only. The loop does not end. It jumps straight to the next round, skipping any lines below the `continue`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    // break: find the first multiple of 7 between 1 and 20
    for (int i = 1; i <= 20; i++) {
        if (i % 7 == 0) {
            cout << "Found " << i << endl;     // Found 7
            break;                             // stop searching
        }
    }

    // continue: print only the odd numbers from 1 to 9
    for (int i = 1; i <= 9; i++) {
        if (i % 2 == 0) {
            continue;                          // even? skip the rest of this round
        }
        cout << i << " ";
    }
    cout << endl;                              // 1 3 5 7 9
    return 0;
}
```

It prints `Found 7`, then `1 3 5 7 9`.

- In the first loop, once `7` is found, `break` stops the loop. It never checks 8 to 20.
- In the second, whenever `i` is even, `continue` skips the `cout` line and moves on to the next `i`.

## How they differ

| Statement | What it does |
| --------- | ------------ |
| `break` | ends the whole loop |
| `continue` | ends only the current round, then the loop carries on |

## A dangerous mistake with continue

In a `while` loop, the step that changes the variable is often at the bottom. If `continue` jumps over it, the variable never changes, and the loop never ends:

```cpp
int i = 0;
while (i < 5) {
    if (i % 2 == 0) {
        continue;      // skips i++ below, so i stays 0 forever!
    }
    i++;
}
```

With a `for` loop, this is not a problem, because the step is in the brackets and always runs. In a `while` loop, make sure the step runs **before** you use `continue`.

## Good to know

- `break` and `continue` only affect the **innermost** loop they are in. If you have a loop inside a loop, `break` leaves only the inner one.
- `break` also ends a `switch` case, as you saw before. It does the same job there.
- Use them for clarity. Too many `break` and `continue` lines can make the flow harder to follow.

## Common mistakes

- **Confusing the two.** `break` leaves the loop. `continue` only skips one round.
- **Using `continue` in a `while` loop before the update line.**

## Check yourself

What does this print? `for (int i = 1; i <= 5; i++) { if (i == 3) continue; cout << i; }` And what if `continue` were `break`?
