export interface Lesson {
  id: string;
  title: string;
  content: string;
  order: number;
}

export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to Python',
    order: 1,
    content: `# Introduction to Python

Python is a high-level, interpreted programming language known for its simplicity and readability. It's perfect for beginners!

## What is Python?

Python was created by Guido van Rossum and first released in 1991. It emphasizes code readability and allows you to express concepts in fewer lines of code.

## Why Learn Python?

- **Easy to learn**: Python has a simple syntax that's easy to read and write
- **Versatile**: Used in web development, data science, AI, automation, and more
- **Large community**: Tons of resources and libraries available
- **In-demand**: One of the most popular programming languages today

## Your First Python Program

Let's start with the classic "Hello, World!" program:

\`\`\`python
print("Hello, World!")
\`\`\`

This simple line of code will output: Hello, World!

## Key Concepts

- **Print statement**: Used to display output
- **Strings**: Text enclosed in quotes
- **Comments**: Lines starting with # are ignored by Python

Congratulations! You've learned the basics of Python!`,
  },
  {
    id: '2',
    title: 'Variables and Data Types',
    order: 2,
    content: `# Variables and Data Types

Variables are containers for storing data values. In Python, you don't need to declare the type of a variable - Python figures it out automatically!

## Creating Variables

\`\`\`python
name = "Alice"
age = 25
height = 5.6
is_student = True
\`\`\`

## Data Types

Python has several built-in data types:

### 1. Strings (str)
Text data enclosed in quotes:
\`\`\`python
message = "Hello, Python!"
\`\`\`

### 2. Integers (int)
Whole numbers:
\`\`\`python
count = 42
\`\`\`

### 3. Floats (float)
Decimal numbers:
\`\`\`python
price = 19.99
\`\`\`

### 4. Booleans (bool)
True or False values:
\`\`\`python
is_active = True
is_complete = False
\`\`\`

## Variable Naming Rules

- Must start with a letter or underscore
- Can contain letters, numbers, and underscores
- Case-sensitive (name and Name are different)
- Cannot use Python keywords (like print, if, for)

## Examples

\`\`\`python
# String variable
greeting = "Welcome to Python!"

# Integer variable
score = 100

# Float variable
temperature = 98.6

# Boolean variable
is_raining = False

# Print variables
print(greeting)
print("Score:", score)
\`\`\`

Great job! You now understand variables and data types!`,
  },
  {
    id: '3',
    title: 'Working with Strings',
    order: 3,
    content: `# Working with Strings

Strings are sequences of characters. Python provides many ways to work with strings!

## String Basics

\`\`\`python
# Single quotes
name = 'Alice'

# Double quotes
message = "Hello, World!"

# Triple quotes for multi-line strings
poem = """Roses are red
Violets are blue
Python is fun
And so are you!"""
\`\`\`

## String Concatenation

Combine strings using the + operator:

\`\`\`python
first_name = "John"
last_name = "Doe"
full_name = first_name + " " + last_name
print(full_name)  # Output: John Doe
\`\`\`

## String Methods

Python has many built-in string methods:

\`\`\`python
text = "Hello Python"

# Convert to uppercase
print(text.upper())  # HELLO PYTHON

# Convert to lowercase
print(text.lower())  # hello python

# Capitalize first letter
print(text.capitalize())  # Hello python

# Replace text
print(text.replace("Python", "World"))  # Hello World

# Find length
print(len(text))  # 12
\`\`\`

## String Formatting (f-strings)

Modern Python way to format strings:

\`\`\`python
name = "Alice"
age = 25
message = f"My name is {name} and I'm {age} years old"
print(message)  # My name is Alice and I'm 25 years old
\`\`\`

## String Indexing

Access individual characters:

\`\`\`python
word = "Python"
print(word[0])  # P
print(word[1])  # y
print(word[-1])  # n (last character)
\`\`\`

## String Slicing

Get parts of a string:

\`\`\`python
text = "Hello World"
print(text[0:5])   # Hello
print(text[6:])    # World
print(text[:5])    # Hello
\`\`\`

Practice these string operations to become comfortable with text manipulation!`,
  },
  {
    id: '4',
    title: 'Lists and Tuples',
    order: 4,
    content: `# Lists and Tuples

Lists and tuples are collections of items. They're essential for organizing data!

## Lists

Lists are ordered, changeable collections:

\`\`\`python
# Create a list
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = ["hello", 42, True, 3.14]
\`\`\`

## List Operations

\`\`\`python
fruits = ["apple", "banana"]

# Add items
fruits.append("orange")  # ["apple", "banana", "orange"]
fruits.insert(0, "grape")  # ["grape", "apple", "banana", "orange"]

# Access items
print(fruits[0])  # grape
print(fruits[-1])  # orange (last item)

# Remove items
fruits.remove("banana")  # Remove by value
fruits.pop()  # Remove last item

# List length
print(len(fruits))  # Number of items
\`\`\`

## Tuples

Tuples are ordered, unchangeable collections:

\`\`\`python
# Create a tuple
coordinates = (10, 20)
colors = ("red", "green", "blue")

# Access items
print(coordinates[0])  # 10
print(colors[1])  # green

# Tuples are immutable (cannot be changed)
# colors[0] = "yellow"  # This would cause an error!
\`\`\`

## When to Use Lists vs Tuples

- **Lists**: When you need to modify the collection
- **Tuples**: When the collection shouldn't change

## Examples

\`\`\`python
# Shopping list (can change)
shopping = ["milk", "bread", "eggs"]
shopping.append("butter")

# RGB color (shouldn't change)
red_color = (255, 0, 0)
\`\`\`

Lists and tuples are powerful tools for organizing data!`,
  },
  {
    id: '5',
    title: 'Conditional Statements',
    order: 5,
    content: `# Conditional Statements

Conditional statements let your program make decisions based on conditions!

## If Statement

The basic conditional statement:

\`\`\`python
age = 18

if age >= 18:
    print("You are an adult")
\`\`\`

## If-Else Statement

Add an alternative action:

\`\`\`python
age = 16

if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")
\`\`\`

## If-Elif-Else Statement

Handle multiple conditions:

\`\`\`python
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
elif score >= 70:
    print("Grade: C")
else:
    print("Grade: F")
\`\`\`

## Comparison Operators

- \`==\` : Equal to
- \`!=\` : Not equal to
- \`>\` : Greater than
- \`<\` : Less than
- \`>=\` : Greater than or equal
- \`<=\` : Less than or equal

## Logical Operators

- \`and\` : Both conditions must be true
- \`or\` : At least one condition must be true
- \`not\` : Reverses the condition

\`\`\`python
age = 25
has_license = True

if age >= 18 and has_license:
    print("You can drive!")
\`\`\`

## Examples

\`\`\`python
# Check if number is positive
number = 5
if number > 0:
    print("Positive number")

# Check weather
weather = "sunny"
if weather == "sunny":
    print("Great day for a walk!")
elif weather == "rainy":
    print("Don't forget your umbrella!")
else:
    print("Check the weather forecast")
\`\`\`

Conditional statements give your programs the ability to make decisions!`,
  },
  {
    id: '6',
    title: 'Loops: For and While',
    order: 6,
    content: `# Loops: For and While

Loops allow you to repeat code multiple times. Python has two main types of loops!

## For Loops

Use for loops when you know how many times to repeat:

\`\`\`python
# Loop through a list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)
\`\`\`

## Range Function

Generate a sequence of numbers:

\`\`\`python
# Count from 0 to 4
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Count from 1 to 10
for i in range(1, 11):
    print(i)  # 1, 2, 3, ..., 10

# Count with steps
for i in range(0, 10, 2):
    print(i)  # 0, 2, 4, 6, 8
\`\`\`

## While Loops

Use while loops when you don't know how many times to repeat:

\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1  # Same as count = count + 1
\`\`\`

## Loop Control

### Break
Exit the loop early:

\`\`\`python
for i in range(10):
    if i == 5:
        break
    print(i)  # Prints 0, 1, 2, 3, 4
\`\`\`

### Continue
Skip to the next iteration:

\`\`\`python
for i in range(10):
    if i % 2 == 0:  # Skip even numbers
        continue
    print(i)  # Prints 1, 3, 5, 7, 9
\`\`\`

## Nested Loops

Loops inside loops:

\`\`\`python
for i in range(3):
    for j in range(2):
        print(f"i={i}, j={j}")
\`\`\`

## Examples

\`\`\`python
# Sum numbers from 1 to 10
total = 0
for i in range(1, 11):
    total += i
print(total)  # 55

# Find even numbers
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
for num in numbers:
    if num % 2 == 0:
        print(num)
\`\`\`

Loops make your code more efficient and powerful!`,
  },
  {
    id: '7',
    title: 'Functions',
    order: 7,
    content: `# Functions

Functions are reusable blocks of code that perform a specific task. They help you organize and reuse code!

## Defining Functions

Create a function using \`def\`:

\`\`\`python
def greet():
    print("Hello, World!")

# Call the function
greet()  # Output: Hello, World!
\`\`\`

## Functions with Parameters

Pass data to functions:

\`\`\`python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Output: Hello, Alice!
greet("Bob")    # Output: Hello, Bob!
\`\`\`

## Functions with Return Values

Functions can return data:

\`\`\`python
def add(a, b):
    return a + b

result = add(5, 3)
print(result)  # Output: 8
\`\`\`

## Multiple Parameters

Functions can take multiple parameters:

\`\`\`python
def calculate_area(length, width):
    return length * width

area = calculate_area(5, 10)
print(area)  # Output: 50
\`\`\`

## Default Parameters

Set default values for parameters:

\`\`\`python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")              # Hello, Alice!
greet("Bob", "Hi")          # Hi, Bob!
\`\`\`

## Examples

\`\`\`python
# Function to check if number is even
def is_even(number):
    return number % 2 == 0

print(is_even(4))   # True
print(is_even(5))   # False

# Function to find maximum
def find_max(numbers):
    max_num = numbers[0]
    for num in numbers:
        if num > max_num:
            max_num = num
    return max_num

print(find_max([3, 7, 2, 9, 1]))  # 9
\`\`\`

Functions make your code organized, reusable, and easier to maintain!`,
  },
  {
    id: '8',
    title: 'Dictionaries',
    order: 8,
    content: `# Dictionaries

Dictionaries store data in key-value pairs. They're perfect for organizing related information!

## Creating Dictionaries

\`\`\`python
# Empty dictionary
person = {}

# Dictionary with data
person = {
    "name": "Alice",
    "age": 25,
    "city": "New York"
}
\`\`\`

## Accessing Values

Get values using keys:

\`\`\`python
person = {"name": "Alice", "age": 25}

print(person["name"])  # Alice
print(person["age"])   # 25
\`\`\`

## Adding and Modifying

\`\`\`python
person = {"name": "Alice"}

# Add new key-value pair
person["age"] = 25

# Modify existing value
person["name"] = "Bob"

print(person)  # {"name": "Bob", "age": 25}
\`\`\`

## Dictionary Methods

\`\`\`python
person = {"name": "Alice", "age": 25}

# Get all keys
print(person.keys())    # dict_keys(['name', 'age'])

# Get all values
print(person.values())  # dict_values(['Alice', 25])

# Get all items
print(person.items())   # dict_items([('name', 'Alice'), ('age', 25)])

# Check if key exists
print("name" in person)  # True

# Get value with default
print(person.get("city", "Unknown"))  # Unknown
\`\`\`

## Looping Through Dictionaries

\`\`\`python
person = {"name": "Alice", "age": 25, "city": "New York"}

# Loop through keys
for key in person:
    print(key, person[key])

# Loop through items
for key, value in person.items():
    print(f"{key}: {value}")
\`\`\`

## Examples

\`\`\`python
# Student grades
grades = {
    "Alice": 95,
    "Bob": 87,
    "Charlie": 92
}

# Add new student
grades["Diana"] = 88

# Update grade
grades["Bob"] = 90

# Find average
total = sum(grades.values())
average = total / len(grades)
print(f"Average: {average}")
\`\`\`

Dictionaries are powerful for organizing and accessing data!`,
  },
  {
    id: '9',
    title: 'Working with Files',
    order: 9,
    content: `# Working with Files

Python makes it easy to read from and write to files!

## Opening Files

Use \`open()\` to work with files:

\`\`\`python
# Open file for reading
file = open("data.txt", "r")
content = file.read()
file.close()
\`\`\`

## File Modes

- \`"r"\` : Read mode (default)
- \`"w"\` : Write mode (overwrites file)
- \`"a"\` : Append mode (adds to end)
- \`"x"\` : Create mode (fails if file exists)

## Reading Files

\`\`\`python
# Read entire file
with open("data.txt", "r") as file:
    content = file.read()
    print(content)

# Read line by line
with open("data.txt", "r") as file:
    for line in file:
        print(line.strip())  # strip() removes newline
\`\`\`

## Writing Files

\`\`\`python
# Write to file
with open("output.txt", "w") as file:
    file.write("Hello, World!\\n")
    file.write("This is a new line")

# Append to file
with open("output.txt", "a") as file:
    file.write("\\nThis is appended")
\`\`\`

## Using 'with' Statement

The \`with\` statement automatically closes the file:

\`\`\`python
# Good practice - automatically closes file
with open("data.txt", "r") as file:
    content = file.read()

# File is automatically closed here
\`\`\`

## Examples

\`\`\`python
# Read and process file
with open("numbers.txt", "r") as file:
    numbers = []
    for line in file:
        numbers.append(int(line.strip()))
    
    total = sum(numbers)
    print(f"Sum: {total}")

# Write data to file
data = ["Alice", "Bob", "Charlie"]
with open("names.txt", "w") as file:
    for name in data:
        file.write(name + "\\n")
\`\`\`

File operations are essential for working with data!`,
  },
  {
    id: '10',
    title: 'Error Handling',
    order: 10,
    content: `# Error Handling

Errors happen! Python provides ways to handle them gracefully.

## Try-Except Block

Catch and handle errors:

\`\`\`python
try:
    number = int(input("Enter a number: "))
    result = 10 / number
    print(f"Result: {result}")
except ValueError:
    print("That's not a valid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")
\`\`\`

## Multiple Exceptions

Handle different types of errors:

\`\`\`python
try:
    # Some code that might fail
    value = int("abc")
except ValueError:
    print("Invalid number format")
except TypeError:
    print("Wrong type")
except Exception as e:
    print(f"An error occurred: {e}")
\`\`\`

## Finally Block

Code that always runs:

\`\`\`python
try:
    file = open("data.txt", "r")
    content = file.read()
except FileNotFoundError:
    print("File not found!")
finally:
    print("This always runs")
    # Good place to close files or clean up
\`\`\`

## Else Block

Runs when no exception occurs:

\`\`\`python
try:
    number = int(input("Enter a number: "))
except ValueError:
    print("Invalid input")
else:
    print(f"You entered: {number}")
\`\`\`

## Common Exceptions

- \`ValueError\`: Wrong value type
- \`TypeError\`: Wrong data type
- \`IndexError\`: List index out of range
- \`KeyError\`: Dictionary key not found
- \`FileNotFoundError\`: File doesn't exist
- \`ZeroDivisionError\`: Division by zero

## Examples

\`\`\`python
# Safe division
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero!"
    except TypeError:
        return "Invalid input types"

print(safe_divide(10, 2))   # 5.0
print(safe_divide(10, 0))   # Cannot divide by zero!

# Safe list access
def get_item(items, index):
    try:
        return items[index]
    except IndexError:
        return "Index out of range"

print(get_item([1, 2, 3], 1))  # 2
print(get_item([1, 2, 3], 5))  # Index out of range
\`\`\`

Error handling makes your programs more robust and user-friendly!`,
  },
  {
    id: '11',
    title: 'List Comprehensions',
    order: 11,
    content: `# List Comprehensions

List comprehensions provide a concise way to create lists. They're elegant and Pythonic!

## Basic List Comprehension

\`\`\`python
# Traditional way
squares = []
for x in range(10):
    squares.append(x**2)

# List comprehension way
squares = [x**2 for x in range(10)]
\`\`\`

## With Conditions

Filter items with conditions:

\`\`\`python
# Even numbers
evens = [x for x in range(20) if x % 2 == 0]

# Numbers greater than 5
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
filtered = [x for x in numbers if x > 5]
\`\`\`

## Nested List Comprehensions

\`\`\`python
# Create a matrix
matrix = [[i*j for j in range(3)] for i in range(3)]
# Result: [[0, 0, 0], [0, 1, 2], [0, 2, 4]]
\`\`\`

## String Operations

\`\`\`python
# Convert to uppercase
words = ["hello", "world", "python"]
upper_words = [word.upper() for word in words]

# Filter by length
long_words = [word for word in words if len(word) > 5]
\`\`\`

## Examples

\`\`\`python
# Square even numbers only
squares = [x**2 for x in range(10) if x % 2 == 0]

# Extract first letters
names = ["Alice", "Bob", "Charlie"]
initials = [name[0] for name in names]
\`\`\`

List comprehensions make your code more readable and efficient!`,
  },
  {
    id: '12',
    title: 'Sets',
    order: 12,
    content: `# Sets

Sets are unordered collections of unique elements. They're perfect for removing duplicates and set operations!

## Creating Sets

\`\`\`python
# Empty set
my_set = set()

# Set with values
numbers = {1, 2, 3, 4, 5}
fruits = {"apple", "banana", "orange"}
\`\`\`

## Set Operations

\`\`\`python
set1 = {1, 2, 3, 4}
set2 = {3, 4, 5, 6}

# Union (all elements from both sets)
union = set1 | set2  # {1, 2, 3, 4, 5, 6}

# Intersection (common elements)
intersection = set1 & set2  # {3, 4}

# Difference (elements in set1 but not in set2)
difference = set1 - set2  # {1, 2}

# Symmetric difference (elements in either set, but not both)
sym_diff = set1 ^ set2  # {1, 2, 5, 6}
\`\`\`

## Set Methods

\`\`\`python
my_set = {1, 2, 3}

# Add element
my_set.add(4)

# Remove element
my_set.remove(2)

# Check membership
print(3 in my_set)  # True

# Length
print(len(my_set))  # Number of elements
\`\`\`

## Removing Duplicates

\`\`\`python
# Remove duplicates from list
numbers = [1, 2, 2, 3, 3, 3, 4]
unique = list(set(numbers))  # [1, 2, 3, 4]
\`\`\`

## Examples

\`\`\`python
# Find common elements
list1 = [1, 2, 3, 4, 5]
list2 = [4, 5, 6, 7, 8]
common = set(list1) & set(list2)  # {4, 5}

# Check if all elements are unique
def all_unique(items):
    return len(items) == len(set(items))

print(all_unique([1, 2, 3]))  # True
print(all_unique([1, 2, 2]))  # False
\`\`\`

Sets are powerful for working with unique collections!`,
  },
  {
    id: '13',
    title: 'Modules and Packages',
    order: 13,
    content: `# Modules and Packages

Modules let you organize code into reusable files. Packages organize modules into directories!

## Importing Modules

\`\`\`python
# Import entire module
import math
print(math.sqrt(16))  # 4.0

# Import specific function
from math import sqrt
print(sqrt(16))  # 4.0

# Import with alias
import math as m
print(m.pi)  # 3.14159...
\`\`\`

## Common Built-in Modules

\`\`\`python
# Random module
import random
number = random.randint(1, 100)
choice = random.choice(["apple", "banana", "orange"])

# Math module
import math
print(math.pi)
print(math.floor(3.7))  # 3
print(math.ceil(3.2))   # 4

# Datetime module
from datetime import datetime
now = datetime.now()
print(now)
\`\`\`

## Creating Your Own Module

Create a file called \`my_module.py\`:

\`\`\`python
# my_module.py
def greet(name):
    return f"Hello, {name}!"

def add(a, b):
    return a + b
\`\`\`

Then import it:

\`\`\`python
import my_module
print(my_module.greet("Alice"))
print(my_module.add(5, 3))
\`\`\`

## Standard Library

Python comes with many built-in modules:

- \`os\`: Operating system interface
- \`sys\`: System-specific parameters
- \`json\`: JSON encoder and decoder
- \`csv\`: CSV file reading and writing
- \`re\`: Regular expressions
- \`collections\`: Specialized data structures

## Examples

\`\`\`python
# Using random module
import random

# Generate random number
num = random.randint(1, 10)

# Shuffle a list
cards = ["Ace", "King", "Queen", "Jack"]
random.shuffle(cards)

# Pick random item
color = random.choice(["red", "blue", "green"])
\`\`\`

Modules help you organize and reuse code effectively!`,
  },
  {
    id: '14',
    title: 'Object-Oriented Programming Basics',
    order: 14,
    content: `# Object-Oriented Programming Basics

Object-Oriented Programming (OOP) organizes code into objects that contain both data and functions!

## What is OOP?

OOP is a programming paradigm based on the concept of "objects". Objects have:
- **Attributes**: Data (variables)
- **Methods**: Functions that work with the data

## Classes and Objects

A class is a blueprint, an object is an instance:

\`\`\`python
# Define a class
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def bark(self):
        return f"{self.name} says Woof!"

# Create objects (instances)
dog1 = Dog("Buddy", 3)
dog2 = Dog("Max", 5)

print(dog1.bark())  # Buddy says Woof!
print(dog2.bark())  # Max says Woof!
\`\`\`

## The __init__ Method

\`__init__\` is called when an object is created:

\`\`\`python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def introduce(self):
        return f"Hi, I'm {self.name} and I'm {self.age} years old"

person = Person("Alice", 25)
print(person.introduce())
\`\`\`

## Instance Variables

Variables that belong to each object:

\`\`\`python
class Car:
    def __init__(self, brand, model):
        self.brand = brand
        self.model = model
        self.speed = 0
    
    def accelerate(self):
        self.speed += 10
    
    def get_info(self):
        return f"{self.brand} {self.model} - Speed: {self.speed}"

car = Car("Toyota", "Camry")
car.accelerate()
print(car.get_info())
\`\`\`

## Examples

\`\`\`python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
    
    def deposit(self, amount):
        self.balance += amount
        return f"Deposited {amount}. New balance: {self.balance}"
    
    def withdraw(self, amount):
        if amount <= self.balance:
            self.balance -= amount
            return f"Withdrew {amount}. New balance: {self.balance}"
        return "Insufficient funds"

account = BankAccount("Alice", 100)
print(account.deposit(50))
print(account.withdraw(30))
\`\`\`

OOP helps you model real-world concepts in your code!`,
  },
  {
    id: '15',
    title: 'Classes and Methods',
    order: 15,
    content: `# Classes and Methods

Learn more about classes, different types of methods, and class attributes!

## Instance Methods

Methods that work with instance data:

\`\`\`python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height
    
    def perimeter(self):
        return 2 * (self.width + self.height)
    
    def is_square(self):
        return self.width == self.height

rect = Rectangle(5, 5)
print(rect.area())        # 25
print(rect.is_square())  # True
\`\`\`

## Class Attributes

Attributes shared by all instances:

\`\`\`python
class Student:
    school = "Python Academy"  # Class attribute
    
    def __init__(self, name):
        self.name = name  # Instance attribute
    
    def get_info(self):
        return f"{self.name} attends {Student.school}"

student1 = Student("Alice")
student2 = Student("Bob")
print(student1.get_info())  # Alice attends Python Academy
print(Student.school)       # Python Academy
\`\`\`

## Class Methods

Methods that work with the class itself:

\`\`\`python
class Circle:
    pi = 3.14159
    
    def __init__(self, radius):
        self.radius = radius
    
    @classmethod
    def from_diameter(cls, diameter):
        return cls(diameter / 2)
    
    def area(self):
        return Circle.pi * self.radius ** 2

circle = Circle.from_diameter(10)
print(circle.radius)  # 5.0
print(circle.area())  # 78.54...
\`\`\`

## Static Methods

Methods that don't need instance or class data:

\`\`\`python
class MathHelper:
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def multiply(a, b):
        return a * b

result = MathHelper.add(5, 3)  # 8
print(result)
\`\`\`

## Examples

\`\`\`python
class Book:
    total_books = 0  # Class attribute
    
    def __init__(self, title, author):
        self.title = title
        self.author = author
        Book.total_books += 1
    
    def get_info(self):
        return f"'{self.title}' by {self.author}"
    
    @classmethod
    def get_total(cls):
        return cls.total_books

book1 = Book("Python Guide", "Alice")
book2 = Book("Java Basics", "Bob")
print(Book.get_total())  # 2
\`\`\`

Understanding different method types makes your classes more powerful!`,
  },
  {
    id: '16',
    title: 'Inheritance',
    order: 16,
    content: `# Inheritance

Inheritance allows a class to inherit attributes and methods from another class. It promotes code reuse!

## Basic Inheritance

\`\`\`python
# Parent class (base class)
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        return f"{self.name} makes a sound"

# Child class (derived class)
class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

dog = Dog("Buddy")
cat = Cat("Whiskers")
print(dog.speak())  # Buddy says Woof!
print(cat.speak())  # Whiskers says Meow!
\`\`\`

## Using super()

Call parent class methods:

\`\`\`python
class Vehicle:
    def __init__(self, brand, model):
        self.brand = brand
        self.model = model
    
    def get_info(self):
        return f"{self.brand} {self.model}"

class Car(Vehicle):
    def __init__(self, brand, model, doors):
        super().__init__(brand, model)
        self.doors = doors
    
    def get_info(self):
        return f"{super().get_info()} with {self.doors} doors"

car = Car("Toyota", "Camry", 4)
print(car.get_info())  # Toyota Camry with 4 doors
\`\`\`

## Multiple Levels

\`\`\`python
class Person:
    def __init__(self, name):
        self.name = name
    
    def introduce(self):
        return f"I'm {self.name}"

class Student(Person):
    def __init__(self, name, student_id):
        super().__init__(name)
        self.student_id = student_id
    
    def study(self):
        return f"{self.name} is studying"

class GraduateStudent(Student):
    def __init__(self, name, student_id, thesis):
        super().__init__(name, student_id)
        self.thesis = thesis

grad = GraduateStudent("Alice", "12345", "AI Research")
print(grad.introduce())  # I'm Alice
print(grad.study())      # Alice is studying
\`\`\`

## Method Overriding

Child classes can override parent methods:

\`\`\`python
class Shape:
    def area(self):
        return 0

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height

rect = Rectangle(5, 10)
print(rect.area())  # 50
\`\`\`

## Examples

\`\`\`python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
    
    def get_info(self):
        return f"{self.name} earns ${self.salary}"

class Manager(Employee):
    def __init__(self, name, salary, department):
        super().__init__(name, salary)
        self.department = department
    
    def get_info(self):
        return f"{super().get_info()} and manages {self.department}"

manager = Manager("Bob", 80000, "Engineering")
print(manager.get_info())
\`\`\`

Inheritance helps you build upon existing code efficiently!`,
  },
  {
    id: '17',
    title: 'Working with Dates and Time',
    order: 17,
    content: `# Working with Dates and Time

Python's \`datetime\` module makes working with dates and times easy!

## Current Date and Time

\`\`\`python
from datetime import datetime

# Get current date and time
now = datetime.now()
print(now)  # 2024-01-15 14:30:45.123456

# Get just the date
today = datetime.now().date()
print(today)  # 2024-01-15

# Get just the time
current_time = datetime.now().time()
print(current_time)  # 14:30:45.123456
\`\`\`

## Creating Specific Dates

\`\`\`python
from datetime import datetime, date, time

# Create a specific date
birthday = date(2000, 5, 15)
print(birthday)  # 2000-05-15

# Create a specific datetime
event = datetime(2024, 12, 25, 10, 30, 0)
print(event)  # 2024-12-25 10:30:00
\`\`\`

## Formatting Dates

\`\`\`python
from datetime import datetime

now = datetime.now()

# Format as string
formatted = now.strftime("%Y-%m-%d %H:%M:%S")
print(formatted)  # 2024-01-15 14:30:45

# Common format codes
print(now.strftime("%B %d, %Y"))  # January 15, 2024
print(now.strftime("%A"))         # Monday
print(now.strftime("%I:%M %p"))  # 02:30 PM
\`\`\`

## Parsing Dates

\`\`\`python
from datetime import datetime

# Parse string to datetime
date_string = "2024-01-15 14:30:00"
parsed = datetime.strptime(date_string, "%Y-%m-%d %H:%M:%S")
print(parsed)
\`\`\`

## Date Arithmetic

\`\`\`python
from datetime import datetime, timedelta

now = datetime.now()

# Add days
future = now + timedelta(days=7)
print(future)

# Subtract days
past = now - timedelta(days=30)
print(past)

# Add hours
later = now + timedelta(hours=5)
print(later)

# Calculate difference
date1 = datetime(2024, 1, 1)
date2 = datetime(2024, 1, 15)
difference = date2 - date1
print(difference.days)  # 14
\`\`\`

## Examples

\`\`\`python
from datetime import datetime, timedelta

# Calculate age
birth_date = datetime(2000, 5, 15)
today = datetime.now()
age = today.year - birth_date.year
print(f"Age: {age} years")

# Days until event
event_date = datetime(2024, 12, 25)
days_left = (event_date - today).days
print(f"Days until event: {days_left}")
\`\`\`

The datetime module is essential for any time-related operations!`,
  },
  {
    id: '18',
    title: 'Regular Expressions',
    order: 18,
    content: `# Regular Expressions

Regular expressions (regex) are powerful patterns for matching and manipulating text!

## Basic Patterns

\`\`\`python
import re

# Search for pattern
text = "Hello, my email is alice@example.com"
match = re.search(r"\\w+@\\w+\\.\\w+", text)
if match:
    print(match.group())  # alice@example.com
\`\`\`

## Common Patterns

\`\`\`python
import re

# \\d - digits
# \\w - word characters (letters, digits, underscore)
# \\s - whitespace
# . - any character
# * - zero or more
# + - one or more
# ? - zero or one

text = "Contact: 123-456-7890"

# Find phone number
phone = re.search(r"\\d{3}-\\d{3}-\\d{4}", text)
print(phone.group())  # 123-456-7890
\`\`\`

## Find All Matches

\`\`\`python
import re

text = "Apples: 5, Bananas: 3, Oranges: 8"

# Find all numbers
numbers = re.findall(r"\\d+", text)
print(numbers)  # ['5', '3', '8']

# Find all words
words = re.findall(r"\\w+", text)
print(words)  # ['Apples', '5', 'Bananas', '3', 'Oranges', '8']
\`\`\`

## Substitution

\`\`\`python
import re

text = "Hello, my name is Alice"

# Replace name
new_text = re.sub(r"Alice", "Bob", text)
print(new_text)  # Hello, my name is Bob

# Replace all digits
text = "Price: $100, Discount: $20"
new_text = re.sub(r"\\d+", "X", text)
print(new_text)  # Price: $X, Discount: $X
\`\`\`

## Validation

\`\`\`python
import re

def is_valid_email(email):
    pattern = r"^[\\w\\.-]+@[\\w\\.-]+\\.[a-zA-Z]{2,}$"
    return bool(re.match(pattern, email))

print(is_valid_email("alice@example.com"))  # True
print(is_valid_email("invalid-email"))      # False
\`\`\`

## Examples

\`\`\`python
import re

# Extract dates
text = "Meeting on 2024-01-15 and 2024-02-20"
dates = re.findall(r"\\d{4}-\\d{2}-\\d{2}", text)
print(dates)  # ['2024-01-15', '2024-02-20']

# Split by multiple delimiters
text = "apple,banana;orange:grape"
fruits = re.split(r"[,;:]", text)
print(fruits)  # ['apple', 'banana', 'orange', 'grape']
\`\`\`

Regular expressions are powerful for text processing!`,
  },
  {
    id: '19',
    title: 'Lambda Functions',
    order: 19,
    content: `# Lambda Functions

Lambda functions are small, anonymous functions. They're perfect for short operations!

## Basic Lambda

\`\`\`python
# Regular function
def add(x, y):
    return x + y

# Lambda function
add = lambda x, y: x + y

print(add(5, 3))  # 8
\`\`\`

## With Built-in Functions

### Map
Apply function to all items:

\`\`\`python
numbers = [1, 2, 3, 4, 5]

# Square all numbers
squared = list(map(lambda x: x**2, numbers))
print(squared)  # [1, 4, 9, 16, 25]
\`\`\`

### Filter
Filter items based on condition:

\`\`\`python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Get even numbers
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)  # [2, 4, 6, 8, 10]
\`\`\`

### Sorted
Sort with custom key:

\`\`\`python
students = [
    {"name": "Alice", "age": 20},
    {"name": "Bob", "age": 18},
    {"name": "Charlie", "age": 22}
]

# Sort by age
sorted_students = sorted(students, key=lambda x: x["age"])
print(sorted_students)
\`\`\`

## Multiple Arguments

\`\`\`python
# Lambda with multiple arguments
multiply = lambda x, y, z: x * y * z
print(multiply(2, 3, 4))  # 24
\`\`\`

## Examples

\`\`\`python
# Find maximum in list of dictionaries
people = [
    {"name": "Alice", "score": 95},
    {"name": "Bob", "score": 87},
    {"name": "Charlie", "score": 92}
]

top_scorer = max(people, key=lambda x: x["score"])
print(top_scorer)  # {'name': 'Alice', 'score': 95}

# Transform list
words = ["hello", "world", "python"]
uppercase = list(map(lambda w: w.upper(), words))
print(uppercase)  # ['HELLO', 'WORLD', 'PYTHON']
\`\`\`

Lambda functions make your code more concise and functional!`,
  },
  {
    id: '20',
    title: 'Generators and Iterators',
    order: 20,
    content: `# Generators and Iterators

Generators are a special type of iterator that generate values on-the-fly, saving memory!

## Generator Functions

Use \`yield\` instead of \`return\`:

\`\`\`python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(5):
    print(num)  # 5, 4, 3, 2, 1
\`\`\`

## Generator Expressions

Similar to list comprehensions, but lazy:

\`\`\`python
# List comprehension (eager)
squares_list = [x**2 for x in range(10)]

# Generator expression (lazy)
squares_gen = (x**2 for x in range(10))

# Use generator
for square in squares_gen:
    print(square)
\`\`\`

## Memory Efficiency

\`\`\`python
# This would use a lot of memory
# big_list = [x**2 for x in range(1000000)]

# Generator uses minimal memory
big_gen = (x**2 for x in range(1000000))

# Process one at a time
for value in big_gen:
    if value > 100:
        break
    print(value)
\`\`\`

## Infinite Generators

\`\`\`python
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Generate first 10 Fibonacci numbers
fib = fibonacci()
for _ in range(10):
    print(next(fib))
\`\`\`

## Iterator Protocol

\`\`\`python
class CountUp:
    def __init__(self, limit):
        self.current = 0
        self.limit = limit
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current < self.limit:
            self.current += 1
            return self.current
        raise StopIteration

counter = CountUp(5)
for num in counter:
    print(num)  # 1, 2, 3, 4, 5
\`\`\`

## Examples

\`\`\`python
# Generator for reading large files
def read_large_file(filename):
    with open(filename, 'r') as file:
        for line in file:
            yield line.strip()

# Process file line by line without loading all into memory
for line in read_large_file("data.txt"):
    print(line)

# Generator for even numbers
def evens():
    n = 0
    while True:
        yield n
        n += 2

even_gen = evens()
print(next(even_gen))  # 0
print(next(even_gen))  # 2
print(next(even_gen))  # 4
\`\`\`

Generators are powerful for working with large datasets efficiently!`,
  },
];

