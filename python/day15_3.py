def check_sign(num):
    if num > 0:
        return "positive"
    elif num < 0:
        return "negative"
    else:
        return "neutral"
    
def is_even(num):
    return num % 2 == 0

def is_prime(num):
    if num < 2:
        return False
    for i in range(2, int(num ** 0.5) +1):
        if num % i == 0:
            return False
    return True

def factorial(num):
    result = 1
    for i in range(1, num +1):
        result = result * i
    return result

number = int(input("Enter a number: "))

print(f"{number} is {check_sign(number)}.")
if is_even(number):
    print(f"{number} is even.")
else:
    print(f"{number} is odd.")

if is_prime(number):
    print(f"{number} is prime.")
else:
    print(f"{number} is not prime.")
if number < 0:
    print(f"Factorial of {number} is: {factorial(number)}")
else:
    print("Factorial are not defined for negative.")