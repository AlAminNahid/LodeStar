---
title: String manipulation
reviewed: 2026-12-20
reviewEveryMonths: 12
---

String manipulation means searching, cutting, changing and converting text. These are among the most common jobs in everyday programming: cleaning up names, checking input, building messages.

## Think of editing a sentence on paper

You can circle a word to find it, cut out a piece, cross out something and write something else, or turn the sentence around. The `string` type has a tool for each of these.

## The main tools

| Job | Tool | Example |
| --- | ---- | ------- |
| Take a piece | `s.substr(start, length)` | `s.substr(7, 5)` |
| Find text | `s.find("text")` | gives the position, or `string::npos` if missing |
| Replace a part | `s.replace(start, length, "new")` | |
| Insert text | `s.insert(position, "text")` | |
| Remove a part | `s.erase(start, length)` | |
| Add to the end | `s += "text"` or `s.push_back('c')` | |
| Turn around | `reverse(s.begin(), s.end())` | needs `<algorithm>` |
| Number to text | `to_string(42)` | `"42"` |
| Text to number | `stoi("123")`, `stod("2.5")` | `123`, `2.5` |

Positions count from `0`, like arrays.

## An example

```cpp
#include <iostream>
#include <string>
#include <algorithm>
#include <cctype>
using namespace std;

int main() {
    string s = "Hello, World";

    cout << s.substr(7, 5) << endl;          // World   (start at 7, take 5)
    cout << s.find("World") << endl;         // 7       (where it starts)

    if (s.find("xyz") == string::npos) {
        cout << "not found" << endl;         // find says "not found" with npos
    }

    s.replace(0, 5, "Howdy");                // swap the first 5 letters
    cout << s << endl;                       // Howdy, World

    string r = s;
    reverse(r.begin(), r.end());
    cout << r << endl;                       // dlroW ,ydwoH

    int vowels = 0;
    for (char c : s) {                       // for each character in s
        char lower = tolower(c);
        if (lower == 'a' || lower == 'e' || lower == 'i' ||
            lower == 'o' || lower == 'u') {
            vowels++;
        }
    }
    cout << vowels << endl;                  // 2

    cout << to_string(42) + "!" << endl;     // 42!
    cout << stoi("123") + 1 << endl;         // 124
    return 0;
}
```

It prints `World`, `7`, `not found`, `Howdy, World`, `dlroW ,ydwoH`, `2`, `42!` and `124`.

## Things to know about each tool

- **`find` and `npos`.** When the text is not there, `find` returns a special value called `string::npos`, which is the largest number its type can hold. It is not an ordinary position. Always compare the result with `string::npos` to find out whether the text was found.
- **`substr(start, length)`** takes the length as the second value, not an end position.
- **`for (char c : s)`** is a loop that visits each character in turn, so you do not need an index. It is perfect for counting or checking.
- **`stoi` can fail.** If the text is not a number, such as `stoi("abc")`, the program stops with an error. Only convert text you know is numeric, or check it first.
- **These tools change the string they are called on,** except `substr` and `find`, which only read it. Copy the string first if you want to keep the original, as we did with `r`.

## Common mistakes

- **Mixing up the `substr` arguments.** The second is a length.
- **Not checking for `npos`** before using the result of `find`.
- **Forgetting that a position counts from 0.**
- **Passing a bad position,** which makes the program stop with an error.

## Check yourself

How would you check whether a word is a palindrome, like `"level"`, which reads the same forwards and backwards? (Hint: you have a tool that turns a string around.)
