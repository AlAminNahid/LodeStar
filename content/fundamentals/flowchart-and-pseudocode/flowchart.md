---
title: Flowchart
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A flowchart is a drawing of the steps of a solution. It uses a few simple shapes joined by arrows, so you can see the whole path from start to finish at a glance.

## Think of a map

A map shows you how to get from one place to another, and where the roads split. A flowchart does the same for a solution: it shows the steps in order, and the places where the path splits depending on an answer.

You draw it before you write code. It helps you spot a missing step or a wrong turn while it is still cheap to fix.

## The shapes

Each shape has one job. These four are enough for almost everything:

| Shape           | Name                            | What it means                             |
| --------------- | ------------------------------- | ----------------------------------------- |
| `( Start )`     | Terminator (oval)               | Where the flow begins or ends             |
| `/ Read n /`    | Input or output (parallelogram) | Reading data in, or showing a result      |
| `[ n = n + 1 ]` | Process (rectangle)             | A calculation or an action                |
| `< n > 0 ? >`   | Decision (diamond)              | A yes or no question that splits the path |

Arrows connect the shapes and show the direction to follow.

## An example

> Read a number and say whether it is even or odd.

A number is even if it divides by 2 with nothing left over. Here is the flowchart, drawn with text:

```
          ( Start )
              |
              v
      / Read a number /
              |
              v
    < Divisible by 2? >
       |           |
      Yes          No
       |           |
       v           v
 / Print Even / / Print Odd /
       |           |
       +-----+-----+
             |
             v
          ( End )
```

Follow the arrows from the top. When you reach the diamond, you pick one path, and both paths join again at the end. The program does exactly one of the two prints.

Now look at the same idea in C++:

```cpp
#include <iostream>
using namespace std;

int main() {
    int number;
    cin >> number;                  // read a number
    if (number % 2 == 0) {          // divisible by 2? (% gives the remainder)
        cout << "Even" << endl;     // yes: print Even
    } else {
        cout << "Odd" << endl;      // no: print Odd
    }
    return 0;
}
```

If the user types `4` it prints `Even`, and for `7` it prints `Odd`. Each shape in the drawing became one part of the code. You do not need to understand every symbol yet.

## Tips for drawing

- **Start and end once.** Every flowchart has one start and at least one end.
- **Flow top to bottom.** Keep the arrows going one way so it is easy to follow.
- **Label the decision paths.** Write "Yes" and "No" on the arrows leaving a diamond.
- **Keep each box short.** A few words are enough.
- **Test it with a real value.** Follow the arrows with `4`, then with `7`.

## Common mistakes

- **A path that goes nowhere.** Every arrow must lead to another shape or to the end.
- **A decision with only one exit.** A diamond needs at least two ways out.
- **Too much detail.** If the chart gets huge, split it into smaller charts.

## Check yourself

Draw a flowchart, on paper or in text, for this: "Read a person's age and print Adult if it is 18 or more, otherwise print Minor." Which shape do you need for the age check?
