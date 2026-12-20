---
title: 2D arrays
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A 2D (two-dimensional) array is an array of arrays. It stores values in a grid of **rows and columns**, like a table.

## Think of a spreadsheet or a cinema

A cinema has seats in rows, and each row has numbered seats. To find your seat, you need two numbers: the row and the seat in that row. A 2D array works the same way, and each value is found with two indexes.

A 1D array is one row. A 2D array is a stack of rows.

## Creating a 2D array

You give two sizes: first the number of **rows**, then the number of **columns**.

```cpp
int grid[2][3] = { {1, 2, 3},
                   {4, 5, 6} };
```

This is a grid with 2 rows and 3 columns. Each inner pair of curly brackets is one row.

|           | col 0 | col 1 | col 2 |
| --------- | ----- | ----- | ----- |
| **row 0** | 1     | 2     | 3     |
| **row 1** | 4     | 5     | 6     |

## Reaching a value

Use the row first, then the column: `grid[row][column]`. Counting still starts at 0.

- `grid[0][0]` is `1`, the top left.
- `grid[1][2]` is `6`, the second row and third column.

## Going through every value: nested loops

To visit all the values, you need one loop for the rows, and another loop inside it for the columns. This is the nested loop idea from the loops group.

```cpp
#include <iostream>
using namespace std;

int main() {
    int grid[2][3] = { {1, 2, 3}, {4, 5, 6} };

    // print the grid
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            cout << grid[r][c] << " ";
        }
        cout << endl;                   // new line after each row
    }

    // marks for 3 students in 2 subjects
    int marks[3][2] = { {80, 90}, {70, 60}, {95, 85} };
    for (int s = 0; s < 3; s++) {
        int total = 0;
        for (int sub = 0; sub < 2; sub++) {
            total += marks[s][sub];     // add up one student's marks
        }
        cout << "Student " << s + 1 << ": " << total << endl;
    }
    return 0;
}
```

It prints:

```
1 2 3
4 5 6
Student 1: 170
Student 2: 130
Student 3: 180
```

The outer loop picks the row, and the inner loop walks along that row. In the second part, each row is one student, so adding along a row gives a student's total.

## Good to know

- **The column count is required.** When you give a list, you can leave out the number of rows, as in `int g[][3] = {...}`, but you must always write the number of columns.
- **Same type everywhere.** Every value in the grid has the same type.
- **In memory, it is still one long line,** stored row after row. The two indexes are just a convenient way to find a spot.
- **There can be more dimensions.** A 3D array has three indexes. They are rare for beginners, and work the same way.

## What they are good for

Tables of data, game boards such as tic-tac-toe or chess, images made of pixels, and maps.

## Common mistakes

- **Mixing up row and column.** `grid[r][c]` is row first, column second.
- **Using the wrong limits in the loops.** The row loop goes up to the number of rows, and the column loop to the number of columns.
- **Going out of range.** As with 1D arrays, C++ does not check, so a wrong index silently reads or writes the wrong place.

## Check yourself

For `int g[2][3] = { {1, 2, 3}, {4, 5, 6} };`, what are `g[0][2]` and `g[1][0]`? How many values are in the grid?
