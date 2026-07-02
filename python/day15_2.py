def is_even(num):
    return num % 2 == 0

def square(num):
    return num * num

number = int(input("Enter a number:"))

if is_even(number):
    print(f"{number} is even.")
else:
    print(f"{number} is odd.")

print(f"Square of {number} is", square(number))