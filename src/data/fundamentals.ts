import type { Roadmap } from "@/types/roadmap";

export const fundamentals: Roadmap = {
  slug: "fundamentals",
  title: "Programming Fundamentals",
  description:
    "The 14 building blocks every programmer needs, from your first program to object oriented programming.",
  icon: "code",
  status: "live",
  sections: [
    {
      id: "topics",
      name: "Topics",
      kind: "topics",
      groups: [
        {
          id: "what-is-programming",
          title: "What is programming?",
          items: [
            {
              id: "what-is-a-program",
              title: "What is a program?",
            },
            {
              id: "what-is-a-programming-language",
              title: "What is a programming language?",
            },
            {
              id: "how-code-runs-compilers-and-interpreters",
              title: "How code runs: compilers and interpreters",
            },
            { id: "your-first-program", title: "Your first C++ program" },
          ],
        },
        {
          id: "problem-solving-fundamentals",
          title: "Problem-solving fundamentals",
          items: [
            {
              id: "what-is-a-programming-problem",
              title: "What is a programming problem?",
            },
            {
              id: "understanding-problem-statements",
              title: "Understanding problem statements",
            },
            {
              id: "input-process-and-output-ipo",
              title: "Input, process and output (IPO)",
            },
            {
              id: "breaking-down-a-problem-into-smaller-steps",
              title: "Breaking down a problem into smaller steps",
            },
          ],
        },
        {
          id: "flowchart-and-pseudocode",
          title: "Flowchart and pseudocode",
          items: [
            { id: "flowchart", title: "Flowchart" },
            { id: "pseudocode", title: "Pseudocode" },
          ],
        },
        {
          id: "variables-and-constants",
          title: "Variables and constants",
          items: [
            { id: "what-is-a-variable", title: "What is a variable?" },
            {
              id: "variable-declaration-and-initialization",
              title: "Variable declaration and initialization",
            },
            {
              id: "variable-naming-conventions",
              title: "Variable naming conventions",
            },
            {
              id: "scope-of-variables-local-and-global",
              title: "Scope of variables (local and global)",
            },
            { id: "constants-const", title: "Constants (const)" },
          ],
        },
        {
          id: "data-types",
          title: "Data types",
          items: [
            { id: "integer-int", title: "Integer (int)" },
            {
              id: "floating-point-float-double",
              title: "Floating-point (float, double)",
            },
            { id: "character-char", title: "Character (char)" },
            { id: "boolean-bool", title: "Boolean (bool)" },
            { id: "void-void", title: "Void (void)" },
            { id: "string", title: "String" },
            {
              id: "type-modifiers-short-long-signed-unsigned",
              title: "Type modifiers (short, long, signed, unsigned)",
            },
            {
              id: "size-of-data-types-sizeof",
              title: "Size of data types (sizeof)",
            },
          ],
        },
        {
          id: "type-conversion",
          title: "Type conversion",
          items: [
            {
              id: "implicit-type-conversion",
              title: "Implicit type conversion",
            },
            {
              id: "explicit-type-conversion",
              title: "Explicit type conversion",
            },
            {
              id: "narrowing-and-widening-conversion",
              title: "Narrowing and widening conversion",
            },
          ],
        },
        {
          id: "operators",
          title: "Operators",
          items: [
            { id: "arithmetic", title: "Arithmetic" },
            { id: "relational", title: "Relational" },
            { id: "logical", title: "Logical" },
            { id: "assignment", title: "Assignment" },
            { id: "compound-assignment", title: "Compound assignment" },
            { id: "increment-and-decrement", title: "Increment and decrement" },
            { id: "modulus-operator", title: "Modulus operator" },
            {
              id: "operator-precedence-and-associativity",
              title: "Operator precedence and associativity",
            },
            { id: "ternary", title: "Ternary" },
          ],
        },
        {
          id: "conditional-statements",
          title: "Conditional statements",
          items: [
            { id: "if-else-if-else", title: "if, else if, else" },
            { id: "switch", title: "switch" },
          ],
        },
        {
          id: "loops",
          title: "Loops",
          items: [
            { id: "introduction-to-loops", title: "Introduction to loops" },
            { id: "types-of-loops", title: "Types of loops" },
            { id: "loop-control-statements", title: "Loop control statements" },
            { id: "looping-concepts", title: "Looping concepts" },
          ],
        },
        {
          id: "functions",
          title: "Functions",
          items: [
            {
              id: "introduction-to-functions",
              title: "Introduction to functions",
            },
            { id: "function-parameters", title: "Function parameters" },
            { id: "function-concepts", title: "Function concepts" },
          ],
        },
        {
          id: "arrays",
          title: "Arrays",
          items: [
            { id: "1d-arrays", title: "1D arrays" },
            { id: "2d-arrays", title: "2D arrays" },
          ],
        },
        {
          id: "pointers",
          title: "Pointers",
          items: [
            { id: "pointer-fundamentals", title: "Pointer fundamentals" },
            { id: "pointer-operations", title: "Pointer operations" },
            { id: "pointer-types", title: "Pointer types" },
            { id: "pointers-and-functions", title: "Pointers and functions" },
            { id: "memory-management", title: "Memory management" },
          ],
        },
        {
          id: "strings-and-character-arrays",
          title: "Strings and character arrays",
          items: [
            { id: "character-fundamentals", title: "Character fundamentals" },
            { id: "character-arrays", title: "Character arrays" },
            { id: "string-fundamentals", title: "String fundamentals" },
            { id: "string-manipulation", title: "String manipulation" },
          ],
        },
        {
          id: "object-oriented-programming-oop",
          title: "Object oriented programming (OOP)",
          items: [
            { id: "oop-fundamentals", title: "OOP fundamentals" },
            {
              id: "constructors-and-destructors",
              title: "Constructors and destructors",
            },
            { id: "core-oop-principles", title: "Core OOP principles" },
            { id: "inheritance", title: "Inheritance" },
            { id: "polymorphism", title: "Polymorphism" },
            { id: "static-data-members", title: "Static data members" },
            { id: "static-member-functions", title: "Static member functions" },
            { id: "friend-functions", title: "Friend functions" },
            { id: "friend-classes", title: "Friend classes" },
            {
              id: "composition-and-aggregation",
              title: "Composition and aggregation",
            },
          ],
        },
      ],
    },
  ],
};
