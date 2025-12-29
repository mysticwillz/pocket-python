export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
}

export const quizzes: Quiz[] = [
  {
    id: "1",
    title: "Python Basics Quiz",
    questions: [
      {
        id: "1-1",
        question: 'What is the correct way to print "Hello, World!" in Python?',
        options: [
          'print("Hello, World!")',
          'echo "Hello, World!"',
          'console.log("Hello, World!")',
          'System.out.println("Hello, World!")',
        ],
        correctAnswer: 0,
      },
      {
        id: "1-2",
        question: "Which of the following is a valid variable name in Python?",
        options: ["2name", "my-name", "my_name", "my name"],
        correctAnswer: 2,
      },
      {
        id: "1-3",
        question: "What data type is the value 3.14?",
        options: ["int", "float", "string", "boolean"],
        correctAnswer: 1,
      },
      {
        id: "1-4",
        question: 'What is the result of: "Hello" + " " + "World"?',
        options: ["HelloWorld", "Hello World", "Error", "Hello+World"],
        correctAnswer: 1,
      },
      {
        id: "1-5",
        question: "Which operator is used for exponentiation in Python?",
        options: ["^", "**", "exp", "pow"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "2",
    title: "Variables and Data Types Quiz",
    questions: [
      {
        id: "2-1",
        question: "What will be the output of: print(type(42))?",
        options: ['<class "int">', '<class "float">', '<class "str">', "Error"],
        correctAnswer: 0,
      },
      {
        id: "2-2",
        question: "How do you create a multi-line string in Python?",
        options: [
          "Using single quotes",
          "Using double quotes",
          "Using triple quotes",
          "You cannot create multi-line strings",
        ],
        correctAnswer: 2,
      },
      {
        id: "2-3",
        question: 'What is the result of: len("Python")?',
        options: ["5", "6", "7", "Error"],
        correctAnswer: 1,
      },
      {
        id: "2-4",
        question: "Which is the correct way to format a string with variables?",
        options: [
          'f"My name is {name}"',
          '"My name is {name}"',
          '"My name is " + name',
          "All of the above",
        ],
        correctAnswer: 3,
      },
      {
        id: "2-5",
        question: 'What is the value of: "hello".upper()?',
        options: ["hello", "HELLO", "Hello", "Error"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "3",
    title: "Lists and Conditionals Quiz",
    questions: [
      {
        id: "3-1",
        question: "How do you add an item to the end of a list?",
        options: [
          "list.add()",
          "list.append()",
          "list.insert()",
          "list.push()",
        ],
        correctAnswer: 1,
      },
      {
        id: "3-2",
        question: "What is the main difference between lists and tuples?",
        options: [
          "Lists are faster",
          "Tuples are mutable, lists are not",
          "Lists are mutable, tuples are not",
          "There is no difference",
        ],
        correctAnswer: 2,
      },
      {
        id: "3-3",
        question:
          'What will be printed: if 5 > 3: print("Yes") else: print("No")',
        options: ["Yes", "No", "Error", "Nothing"],
        correctAnswer: 0,
      },
      {
        id: "3-4",
        question: "Which operator checks if two values are equal?",
        options: ["=", "==", "===", "equals"],
        correctAnswer: 1,
      },
      {
        id: "3-5",
        question: "What is the result of: [1, 2, 3][-1]?",
        options: ["1", "2", "3", "Error"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "4",
    title: "Loops and Iteration Quiz",
    questions: [
      {
        id: "4-1",
        question: "What does range(5) generate?",
        options: ["0 to 4", "1 to 5", "0 to 5", "1 to 4"],
        correctAnswer: 0,
      },
      {
        id: "4-2",
        question: "What keyword is used to exit a loop early?",
        options: ["exit", "break", "stop", "end"],
        correctAnswer: 1,
      },
      {
        id: "4-3",
        question: "What does the continue statement do?",
        options: [
          "Exits the loop",
          "Skips to the next iteration",
          "Stops the program",
          "Repeats the current iteration",
        ],
        correctAnswer: 1,
      },
      {
        id: "4-4",
        question: "How many times will this loop run: for i in range(3):",
        options: ["2", "3", "4", "5"],
        correctAnswer: 1,
      },
      {
        id: "4-5",
        question: "What is the output of: for i in range(1, 4): print(i)",
        options: ["1 2 3", "0 1 2 3", "1 2 3 4", "0 1 2"],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "5",
    title: "Functions Quiz",
    questions: [
      {
        id: "5-1",
        question: "What keyword is used to define a function?",
        options: ["function", "def", "func", "define"],
        correctAnswer: 1,
      },
      {
        id: "5-2",
        question: "What keyword is used to return a value from a function?",
        options: ["return", "give", "output", "send"],
        correctAnswer: 0,
      },
      {
        id: "5-3",
        question:
          "What is the output of: def add(a, b): return a + b\nprint(add(2, 3))",
        options: ["5", "23", "Error", "None"],
        correctAnswer: 0,
      },
      {
        id: "5-4",
        question: "Can a function have multiple return statements?",
        options: [
          "No, only one",
          "Yes, but only one will execute",
          "Yes, all will execute",
          "No, functions can't return values",
        ],
        correctAnswer: 1,
      },
      {
        id: "5-5",
        question: "What happens if a function doesn't have a return statement?",
        options: [
          "Returns None",
          "Returns 0",
          "Causes an error",
          "Returns empty string",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "6",
    title: "Dictionaries Quiz",
    questions: [
      {
        id: "6-1",
        question: "How do you access a value in a dictionary?",
        options: [
          "dict.value(key)",
          "dict[key]",
          "dict.get(key)",
          "Both B and C",
        ],
        correctAnswer: 3,
      },
      {
        id: "6-2",
        question: "What method returns all keys in a dictionary?",
        options: [".keys()", ".get_keys()", ".all_keys()", ".key_list()"],
        correctAnswer: 0,
      },
      {
        id: "6-3",
        question: "How do you add a new key-value pair to a dictionary?",
        options: [
          "dict.add(key, value)",
          "dict[key] = value",
          "dict.insert(key, value)",
          "dict.append(key, value)",
        ],
        correctAnswer: 1,
      },
      {
        id: "6-4",
        question: "What is the result of: {'a': 1, 'b': 2}['c']",
        options: ["None", "0", "KeyError", "Empty"],
        correctAnswer: 2,
      },
      {
        id: "6-5",
        question: "What method safely gets a value with a default?",
        options: [".get()", ".fetch()", ".retrieve()", ".obtain()"],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "7",
    title: "Advanced Python Quiz",
    questions: [
      {
        id: "7-1",
        question: "What is a list comprehension?",
        options: [
          "A way to create lists",
          "A type of loop",
          "A function",
          "A data type",
        ],
        correctAnswer: 0,
      },
      {
        id: "7-2",
        question: "What does the 'with' statement do when working with files?",
        options: [
          "Opens the file",
          "Automatically closes the file",
          "Reads the file",
          "Writes to the file",
        ],
        correctAnswer: 1,
      },
      {
        id: "7-3",
        question: "What is the purpose of try-except blocks?",
        options: [
          "To create loops",
          "To handle errors",
          "To define functions",
          "To import modules",
        ],
        correctAnswer: 1,
      },
      {
        id: "7-4",
        question: "What file mode is used to append to a file?",
        options: ["'r'", "'w'", "'a'", "'x'"],
        correctAnswer: 2,
      },
      {
        id: "7-5",
        question: "What exception is raised when dividing by zero?",
        options: ["ValueError", "TypeError", "ZeroDivisionError", "MathError"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "8",
    title: "List Comprehensions and Sets Quiz",
    questions: [
      {
        id: "8-1",
        question: "What is a list comprehension?",
        options: [
          "A way to create lists concisely",
          "A type of loop",
          "A function",
          "A data structure",
        ],
        correctAnswer: 0,
      },
      {
        id: "8-2",
        question: "What is the output of: [x**2 for x in range(5)]",
        options: [
          "[0, 1, 4, 9, 16]",
          "[1, 4, 9, 16, 25]",
          "[2, 4, 6, 8, 10]",
          "Error",
        ],
        correctAnswer: 0,
      },
      {
        id: "8-3",
        question: "What is a set in Python?",
        options: [
          "An ordered collection",
          "An unordered collection of unique elements",
          "A dictionary",
          "A list",
        ],
        correctAnswer: 1,
      },
      {
        id: "8-4",
        question: "How do you find the union of two sets?",
        options: ["set1 + set2", "set1 | set2", "set1 & set2", "set1 - set2"],
        correctAnswer: 1,
      },
      {
        id: "8-5",
        question: "What does this do: list(set([1, 2, 2, 3, 3]))",
        options: [
          "Removes duplicates",
          "Adds duplicates",
          "Sorts the list",
          "Reverses the list",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "9",
    title: "Modules and OOP Quiz",
    questions: [
      {
        id: "9-1",
        question: "What keyword is used to import a module?",
        options: ["import", "include", "require", "load"],
        correctAnswer: 0,
      },
      {
        id: "9-2",
        question: "What is the __init__ method used for?",
        options: [
          "To initialize an object",
          "To delete an object",
          "To print an object",
          "To compare objects",
        ],
        correctAnswer: 0,
      },
      {
        id: "9-3",
        question: "What does 'self' refer to in a class method?",
        options: [
          "The class itself",
          "The instance of the object",
          "A parameter",
          "A variable",
        ],
        correctAnswer: 1,
      },
      {
        id: "9-4",
        question: "What is inheritance in OOP?",
        options: [
          "Creating new classes",
          "A class inheriting from another class",
          "Deleting classes",
          "Renaming classes",
        ],
        correctAnswer: 1,
      },
      {
        id: "9-5",
        question: "What does super() do?",
        options: [
          "Calls the parent class",
          "Calls the child class",
          "Creates a new object",
          "Deletes an object",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "10",
    title: "Dates, Regex, and Advanced Topics Quiz",
    questions: [
      {
        id: "10-1",
        question: "Which module is used for working with dates?",
        options: ["date", "time", "datetime", "calendar"],
        correctAnswer: 2,
      },
      {
        id: "10-2",
        question: "What does timedelta do?",
        options: [
          "Represents a duration",
          "Formats dates",
          "Parses dates",
          "Deletes dates",
        ],
        correctAnswer: 0,
      },
      {
        id: "10-3",
        question: "What module is used for regular expressions?",
        options: ["regex", "re", "pattern", "match"],
        correctAnswer: 1,
      },
      {
        id: "10-4",
        question: "What does \\d match in regex?",
        options: ["Any character", "Digits", "Letters", "Whitespace"],
        correctAnswer: 1,
      },
      {
        id: "10-5",
        question: "What is a lambda function?",
        options: [
          "A named function",
          "An anonymous function",
          "A class method",
          "A module",
        ],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "11",
    title: "Generators and Iterators Quiz",
    questions: [
      {
        id: "11-1",
        question: "What keyword is used in generator functions?",
        options: ["return", "yield", "generate", "create"],
        correctAnswer: 1,
      },
      {
        id: "11-2",
        question: "What is the main advantage of generators?",
        options: [
          "They're faster",
          "They use less memory",
          "They're easier to write",
          "They have more features",
        ],
        correctAnswer: 1,
      },
      {
        id: "11-3",
        question:
          "What is the difference between a list comprehension and a generator expression?",
        options: [
          "No difference",
          "Generator is lazy, list is eager",
          "List is lazy, generator is eager",
          "They're the same thing",
        ],
        correctAnswer: 1,
      },
      {
        id: "11-4",
        question:
          "What method is called to get the next value from an iterator?",
        options: ["next()", "get()", "fetch()", "retrieve()"],
        correctAnswer: 0,
      },
      {
        id: "11-5",
        question: "What exception is raised when an iterator is exhausted?",
        options: ["StopIteration", "IteratorError", "EndError", "NoMoreItems"],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "12",
    title: "Comprehensive Python Quiz",
    questions: [
      {
        id: "12-1",
        question: "What is the output of: [x for x in range(5) if x % 2 == 0]",
        options: ["[0, 2, 4]", "[1, 3]", "[0, 1, 2, 3, 4]", "[2, 4]"],
        correctAnswer: 0,
      },
      {
        id: "12-2",
        question: "What does map() do?",
        options: [
          "Applies a function to all items",
          "Creates a map",
          "Filters items",
          "Sorts items",
        ],
        correctAnswer: 0,
      },
      {
        id: "12-3",
        question: "What is method overriding?",
        options: [
          "Creating a new method",
          "Replacing a parent method in child class",
          "Deleting a method",
          "Renaming a method",
        ],
        correctAnswer: 1,
      },
      {
        id: "12-4",
        question: "What does filter() do?",
        options: [
          "Applies a function",
          "Filters items based on condition",
          "Sorts items",
          "Maps items",
        ],
        correctAnswer: 1,
      },
      {
        id: "12-5",
        question: "What is the purpose of @staticmethod decorator?",
        options: [
          "To create instance methods",
          "To create methods that don't need self",
          "To create class methods",
          "To create properties",
        ],
        correctAnswer: 1,
      },
    ],
  },
];
