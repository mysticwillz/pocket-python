export interface Project {
  id: string;
  title: string;
  description: string;
  steps: string[];
  exampleCode: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Personal Calculator',
    description: 'Build a simple calculator that can perform basic arithmetic operations (addition, subtraction, multiplication, division).',
    steps: [
      'Create variables for two numbers',
      'Perform addition and print the result',
      'Perform subtraction and print the result',
      'Perform multiplication and print the result',
      'Perform division and print the result',
      'Try with different numbers',
    ],
    exampleCode: `# Personal Calculator
num1 = 10
num2 = 5

# Addition
sum_result = num1 + num2
print(f"{num1} + {num2} = {sum_result}")

# Subtraction
diff_result = num1 - num2
print(f"{num1} - {num2} = {diff_result}")

# Multiplication
prod_result = num1 * num2
print(f"{num1} * {num2} = {prod_result}")

# Division
div_result = num1 / num2
print(f"{num1} / {num2} = {div_result}")`,
  },
  {
    id: '2',
    title: 'To-Do List Manager',
    description: 'Create a simple to-do list where you can add tasks, view all tasks, and see how many tasks you have.',
    steps: [
      'Create an empty list called tasks',
      'Add at least 3 tasks using append()',
      'Print all tasks using a loop or print()',
      'Print the total number of tasks',
      'Try removing a task using remove()',
      'Print the updated list',
    ],
    exampleCode: `# To-Do List Manager
tasks = []

# Add tasks
tasks.append("Learn Python basics")
tasks.append("Complete exercises")
tasks.append("Build a project")

# Print all tasks
print("My To-Do List:")
for task in tasks:
    print(f"- {task}")

# Print count
print(f"Total tasks: {len(tasks)}")

# Remove a task
tasks.remove("Learn Python basics")
print("\\nUpdated list:")
for task in tasks:
    print(f"- {task}")`,
  },
  {
    id: '3',
    title: 'Simple Quiz Game',
    description: 'Create a quiz with multiple choice questions and check if answers are correct.',
    steps: [
      'Create a dictionary or variables for questions and answers',
      'Ask a question and get user input (simulate with a variable)',
      'Check if the answer is correct',
      'Print feedback (correct or incorrect)',
      'Add more questions',
      'Track the score',
    ],
    exampleCode: `# Simple Quiz Game
score = 0

# Question 1
question1 = "What is 2 + 2?"
answer1 = "4"
user_answer1 = "4"  # Simulated user input

if user_answer1 == answer1:
    print("Correct!")
    score += 1
else:
    print("Incorrect!")

# Question 2
question2 = "What is the capital of France?"
answer2 = "Paris"
user_answer2 = "Paris"  # Simulated user input

if user_answer2 == answer2:
    print("Correct!")
    score += 1
else:
    print("Incorrect!")

# Final score
print(f"Your score: {score}/2")`,
  },
  {
    id: '4',
    title: 'Personal Info Card',
    description: 'Create a program that displays your personal information in a formatted card.',
    steps: [
      'Create variables for name, age, city, and hobby',
      'Use f-strings to format the output',
      'Print a nicely formatted card with borders',
      'Use string methods to capitalize or format text',
      'Add more information if desired',
    ],
    exampleCode: `# Personal Info Card
name = "Alice"
age = 25
city = "New York"
hobby = "coding"

# Create formatted card
print("=" * 30)
print("   PERSONAL INFO CARD")
print("=" * 30)
print(f"Name:   {name.upper()}")
print(f"Age:    {age} years old")
print(f"City:   {city.title()}")
print(f"Hobby:  {hobby.capitalize()}")
print("=" * 30)`,
  },
  {
    id: '5',
    title: 'Number Guessing Game',
    description: 'Build an interactive number guessing game where the program picks a random number and the user tries to guess it.',
    steps: [
      'Import the random module',
      'Generate a random number between 1 and 100',
      'Create a loop that asks for guesses',
      'Compare the guess with the secret number',
      'Provide hints (too high or too low)',
      'Count the number of attempts',
      'Congratulate when the user guesses correctly',
    ],
    exampleCode: `# Number Guessing Game
import random

# Generate random number
secret_number = random.randint(1, 100)
attempts = 0

print("I'm thinking of a number between 1 and 100!")

while True:
    guess = int(input("Enter your guess: "))
    attempts += 1
    
    if guess < secret_number:
        print("Too low! Try again.")
    elif guess > secret_number:
        print("Too high! Try again.")
    else:
        print(f"Congratulations! You guessed it in {attempts} attempts!")
        break`,
  },
  {
    id: '6',
    title: 'Password Generator',
    description: 'Create a program that generates random passwords with customizable length and character types.',
    steps: [
      'Import the random module',
      'Create strings for different character types (letters, numbers, symbols)',
      'Ask the user for password length',
      'Ask which character types to include',
      'Generate random characters based on selections',
      'Combine characters to create password',
      'Display the generated password',
    ],
    exampleCode: `# Password Generator
import random
import string

def generate_password(length, use_letters=True, use_numbers=True, use_symbols=False):
    characters = ""
    
    if use_letters:
        characters += string.ascii_letters
    if use_numbers:
        characters += string.digits
    if use_symbols:
        characters += "!@#$%^&*"
    
    password = ''.join(random.choice(characters) for _ in range(length))
    return password

# Generate password
length = 12
password = generate_password(length, use_letters=True, use_numbers=True, use_symbols=True)
print(f"Generated password: {password}")`,
  },
  {
    id: '7',
    title: 'Student Grade Tracker',
    description: 'Build a program to track student grades, calculate averages, and find the highest and lowest scores.',
    steps: [
      'Create a dictionary to store student names and grades',
      'Add multiple students with their grades',
      'Create a function to calculate average grade',
      'Create a function to find highest grade',
      'Create a function to find lowest grade',
      'Display all students and their grades',
      'Show statistics (average, highest, lowest)',
    ],
    exampleCode: `# Student Grade Tracker
students = {
    "Alice": [95, 87, 92, 88],
    "Bob": [78, 85, 90, 82],
    "Charlie": [92, 94, 89, 91]
}

def calculate_average(grades):
    return sum(grades) / len(grades)

def find_highest(students_dict):
    highest = 0
    top_student = ""
    for name, grades in students_dict.items():
        avg = calculate_average(grades)
        if avg > highest:
            highest = avg
            top_student = name
    return top_student, highest

# Display all students
for name, grades in students.items():
    avg = calculate_average(grades)
    print(f"{name}: {grades} - Average: {avg:.2f}")

# Find top student
top_student, top_avg = find_highest(students)
print(f"\\nTop student: {top_student} with average {top_avg:.2f}")`,
  },
  {
    id: '8',
    title: 'Text Analyzer',
    description: 'Create a program that analyzes text and provides statistics like word count, character count, and most common words.',
    steps: [
      'Get text input from user or use a sample text',
      'Count total characters (with and without spaces)',
      'Count total words',
      'Split text into words',
      'Count frequency of each word',
      'Find the most common word',
      'Display all statistics',
    ],
    exampleCode: `# Text Analyzer
text = "Python is great. Python is fun. Python is powerful."

# Character counts
total_chars = len(text)
chars_no_spaces = len(text.replace(" ", ""))

# Word count
words = text.split()
word_count = len(words)

# Word frequency
word_freq = {}
for word in words:
    word = word.lower().strip(".,!?")
    word_freq[word] = word_freq.get(word, 0) + 1

# Most common word
most_common = max(word_freq, key=word_freq.get)

print(f"Total characters: {total_chars}")
print(f"Characters (no spaces): {chars_no_spaces}")
print(f"Word count: {word_count}")
print(f"Most common word: '{most_common}' (appears {word_freq[most_common]} times)")
print(f"\\nWord frequencies: {word_freq}")`,
  },
  {
    id: '9',
    title: 'Expense Tracker',
    description: 'Build a simple expense tracker that allows you to add expenses, view total, and categorize spending.',
    steps: [
      'Create a list or dictionary to store expenses',
      'Create a function to add an expense',
      'Create a function to calculate total expenses',
      'Create a function to categorize expenses',
      'Add sample expenses with categories',
      'Display total spending',
      'Show spending by category',
    ],
    exampleCode: `# Expense Tracker
expenses = []

def add_expense(description, amount, category):
    expense = {
        "description": description,
        "amount": amount,
        "category": category
    }
    expenses.append(expense)

def total_expenses():
    return sum(expense["amount"] for expense in expenses)

def expenses_by_category():
    categories = {}
    for expense in expenses:
        category = expense["category"]
        if category not in categories:
            categories[category] = 0
        categories[category] += expense["amount"]
    return categories

# Add expenses
add_expense("Groceries", 50.00, "Food")
add_expense("Movie ticket", 12.00, "Entertainment")
add_expense("Gas", 40.00, "Transportation")
add_expense("Restaurant", 30.00, "Food")

# Display results
total = total_expenses()
print(f"Total expenses: $" + f"{total:.2f}")
print("\\nExpenses by category:")
for category, total in expenses_by_category().items():
    print(f"{category}: $" + f"{total:.2f}")`,
  },
  {
    id: '10',
    title: 'Rock Paper Scissors Game',
    description: 'Create a classic Rock Paper Scissors game where the user plays against the computer.',
    steps: [
      'Import the random module',
      'Create a list of choices: rock, paper, scissors',
      'Get user choice',
      'Generate random computer choice',
      'Compare choices and determine winner',
      'Handle ties',
      'Display results and ask to play again',
    ],
    exampleCode: `# Rock Paper Scissors
import random

choices = ["rock", "paper", "scissors"]

def determine_winner(user, computer):
    if user == computer:
        return "Tie!"
    elif (user == "rock" and computer == "scissors") or \\
         (user == "paper" and computer == "rock") or \\
         (user == "scissors" and computer == "paper"):
        return "You win!"
    else:
        return "Computer wins!"

# Game loop
user_choice = "rock"  # Simulated input
computer_choice = random.choice(choices)

print(f"You chose: {user_choice}")
print(f"Computer chose: {computer_choice}")
print(determine_winner(user_choice, computer_choice))`,
  },
];

