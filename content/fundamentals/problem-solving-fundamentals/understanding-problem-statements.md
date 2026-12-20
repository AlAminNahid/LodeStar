---
title: Understanding problem statements
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A problem statement is the written description of the task you need to solve. Understanding it means knowing exactly what you are given, what you must produce, and what rules apply, before you write a single line of code.

## Read it like an instruction sheet

Think about a school exam question. If you read it too fast, you answer the wrong thing, even when you know the subject well. Programming is the same. Most wrong programs come from a misunderstood statement, not from bad code.

So read the statement slowly, and ask yourself five questions:

1. **What am I given?** These are the inputs.
2. **What must I produce?** This is the output.
3. **What are the rules?** For example, "only whole numbers" or "at most 100 items".
4. **Are there examples?** Examples show you what a correct answer looks like.
5. **What are the unusual cases?** For example zero, a negative number, or nothing at all.

## An example

> A rectangle has a width and a height. Find its area.

Let us answer the questions:

- **Given:** a width and a height.
- **Produce:** the area.
- **Rule:** area is width times height.
- **Example:** width `4.5` and height `2` gives `9`.

The statement is short, but one detail is missing. Can the width be a decimal like `4.5`, or only a whole number? When a statement does not say, you ask, or you choose the safer option and write your choice down. Here, allowing decimals is safer, because it also works for whole numbers.

That small decision changes the code:

```cpp
#include <iostream>
using namespace std;

int main() {
    double width = 4.5, height = 2;   // double can hold decimals
    double area = width * height;     // width times height
    cout << area << endl;             // output: 9
    return 0;
}
```

If you had assumed whole numbers only, the decimal input would have been handled wrongly. Understanding the statement first prevents that.

## Tips

- **Put it in your own words.** If you can explain the task to a friend without reading it, you understand it.
- **Work an example by hand.** Take the sample input and find the answer yourself. If you get a different answer from the example, you misread something.
- **Look for hidden details.** Words like "only", "at least", "every" and "unique" change the task.

## Common mistakes

- **Skipping the examples.** They are the quickest way to check your understanding.
- **Assuming instead of asking.** If something is unclear, write down what you assumed.

## Check yourself

Read this statement: "Print the largest of three numbers." What is the input? What is the output? What is one unusual case you would want to ask about? (Hint: what if two numbers are equal?)
