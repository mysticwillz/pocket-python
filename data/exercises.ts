export interface Exercise {
  id: string;
  title: string;
  description: string;
  expectedOutput: string;
  hint?: string;
}

export const exercises: Exercise[] = [
  {
    id: "1",
    title: "Hello, Your Name!",
    description: `Write a program that prints "Hello, [Your Name]!" where [Your Name] is your actual name.

Example: If your name is Alice, the output should be "Hello, Alice!"

Use the print() function and string concatenation or f-strings.`,
    expectedOutput: "Hello, [Your Name]!",
    hint: 'Use print("Hello, " + name) or print(f"Hello, {name}!")',
  },
  {
    id: "2",
    title: "Calculate Age",
    description: `Create variables for your birth year and current year, then calculate and print your age.

Example:
- birth_year = 2000
- current_year = 2024
- age = current_year - birth_year
- print(age)

The output should be a number representing your age.`,
    expectedOutput: "A number (your age)",
    hint: "Subtract birth_year from current_year",
  },
  {
    id: "3",
    title: "String Manipulation",
    description: `Given a string "Python Programming", perform the following:
1. Print it in uppercase
2. Print it in lowercase
3. Print the length of the string
4. Replace "Programming" with "Learning"

Use string methods like .upper(), .lower(), len(), and .replace()`,
    expectedOutput:
      "PYTHON PROGRAMMING\npython programming\n20\nPython Learning",
    hint: "Use text.upper(), text.lower(), len(text), and text.replace()",
  },
  {
    id: "4",
    title: "Shopping List",
    description: `Create a shopping list with at least 3 items, then:
1. Print the entire list
2. Add one more item
3. Print the first item
4. Print the last item
5. Print the number of items

Use list methods like append() and len()`,
    expectedOutput: "A list of items, first item, last item, and count",
    hint: "Use shopping_list.append() to add items and len() to count",
  },
  {
    id: "5",
    title: "Grade Checker",
    description: `Write a program that checks a student's score and prints their grade:
- 90 or above: "Grade A"
- 80-89: "Grade B"
- 70-79: "Grade C"
- Below 70: "Grade F"

Use if-elif-else statements to check the score.`,
    expectedOutput: "Grade A, B, C, or F based on the score",
    hint: "Use if score >= 90: ... elif score >= 80: ...",
  },
  {
    id: "6",
    title: "Temperature Converter",
    description: `Convert a temperature from Celsius to Fahrenheit.

Formula: F = (C * 9/5) + 32

Example: If Celsius is 25, Fahrenheit should be 77.

Create a variable for Celsius, calculate Fahrenheit, and print the result.`,
    expectedOutput: "A number representing temperature in Fahrenheit",
    hint: "Use the formula: fahrenheit = (celsius * 9/5) + 32",
  },
  {
    id: "7",
    title: "Number Guessing Game",
    description: `Create a simple number guessing game. Use a variable to store the secret number (e.g., 42), then check if a guessed number matches.

Example:
- secret_number = 42
- guess = 40
- Check if guess equals secret_number and print appropriate message

Use if-else statements to provide feedback.`,
    expectedOutput: "Feedback message based on whether the guess is correct",
    hint: "Use if guess == secret_number: print('Correct!')",
  },
  {
    id: "8",
    title: "Sum of Numbers",
    description: `Write a program that calculates the sum of numbers from 1 to 10.

Use a for loop with range(1, 11) to iterate through numbers and add them together.

Example output should be: 55 (which is 1+2+3+4+5+6+7+8+9+10)`,
    expectedOutput: "55",
    hint: "Use total = 0, then for i in range(1, 11): total += i",
  },
  {
    id: "9",
    title: "Find Maximum Number",
    description: `Given a list of numbers [3, 7, 2, 9, 1, 5], find and print the maximum number.

Use a loop to go through each number and keep track of the largest one you've seen so far.`,
    expectedOutput: "9",
    hint: "Use max_num = numbers[0], then loop and compare each number",
  },
  {
    id: "10",
    title: "Count Even Numbers",
    description: `Given a list of numbers [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], count how many even numbers are in the list.

Use a loop and check if each number is even using the modulo operator (%).`,
    expectedOutput: "5",
    hint: "Use count = 0, then for num in numbers: if num % 2 == 0: count += 1",
  },
  {
    id: "11",
    title: "Create a Function",
    description: `Create a function called greet_person that takes a name as a parameter and prints "Hello, [name]!".

Then call the function with your name.

Example:
- greet_person("Alice") should print "Hello, Alice!"`,
    expectedOutput: "Hello, [name]!",
    hint: "def greet_person(name): print(f'Hello, {name}!')",
  },
  {
    id: "12",
    title: "Calculate Area Function",
    description: `Create a function called calculate_area that takes length and width as parameters and returns the area of a rectangle.

Then call the function with length=5 and width=10, and print the result.`,
    expectedOutput: "50",
    hint: "def calculate_area(length, width): return length * width",
  },
  {
    id: "13",
    title: "Student Dictionary",
    description: `Create a dictionary called student with the following information:
- name: "Alice"
- age: 20
- grade: "A"

Then print each piece of information using the dictionary keys.`,
    expectedOutput: "Alice\n20\nA",
    hint: "student = {'name': 'Alice', 'age': 20, 'grade': 'A'}",
  },
  {
    id: "14",
    title: "Loop Through Dictionary",
    description: `Given a dictionary: {"apple": 5, "banana": 3, "orange": 8}

Loop through the dictionary and print each fruit and its quantity in the format: "Fruit: quantity"`,
    expectedOutput: "apple: 5\nbanana: 3\norange: 8",
    hint: "for fruit, quantity in fruits.items(): print(f'{fruit}: {quantity}')",
  },
  {
    id: "15",
    title: "Reverse a String",
    description: `Write a program that reverses a string "Python" and prints the result.

Use string slicing or a loop to reverse the string.`,
    expectedOutput: "nohtyP",
    hint: "Use text[::-1] or loop backwards through the string",
  },
];
