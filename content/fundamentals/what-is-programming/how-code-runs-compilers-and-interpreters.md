---
title: "How code runs: compilers and interpreters"
reviewed: 2026-12-25
reviewEveryMonths: 12
---

The code you write is called **source code**. The computer cannot run it as it is, so it has to be translated first. Two common tools do this: a **compiler** and an **interpreter**.

## Think of a book in another language

- **A compiler** is like translating the whole book before you read it. It takes time once, then reading is quick.
- **An interpreter** is like a friend who translates aloud, line by line, as you go. You start at once, but the whole read is slower.

## What happens with C++

C++ is normally compiled:

1. You write your code in a file such as `hello.cpp`.
2. The compiler checks it and turns it into a program the computer can run.
3. You run that program.

With the `g++` compiler the two steps look like this:

```bash
g++ hello.cpp -o hello
./hello
```

If the compiler finds a broken rule, it shows an error and does not build the new program. Fix the first error, then compile again.

## Two kinds of errors

- **Compile errors** break the rules of the language, such as a missing `;`. The compiler catches them.
- **Logic errors** follow the rules but give the wrong answer, such as adding when you meant to multiply. Only testing finds these.

## Which languages use what

C++ is usually compiled and Python is usually interpreted. Many languages, including Java and JavaScript, mix both ideas.

## Common mistakes

- **Running the old program after changing the code.** Compile again first.
- **Thinking "it compiled" means "it is correct".** It only means the rules were followed.

## Check yourself

Your program compiles, but it says 2 + 3 is 6. Is that a compile error or a logic error?
