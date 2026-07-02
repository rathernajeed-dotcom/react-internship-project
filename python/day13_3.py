def prime(num):
    if num <= 1:
        return False
    
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True

while True:

    number = int(input("PLease enter numbers till 0:   "))

    if number == 0:
        print("You ended the program.")
        break
    if prime(number):
        print(f"{number} is a prime number.")
    else:
        print(f"{number} is not a prime number.")




number = int(input("Please enter numbers till 0: "))

while number != 0:
    if prime(number):
        print(f"{number} is a prime number.")
    else:
        print(f"{number} is not a prime number.")
    
    number = int(input("Please enter numbers till 0: "))

print("You ended the program.")





while True:
    try:
        number = int(input("Enter a positive number (0 to exit): "))
    except ValueError:
        print("Invalid input.")
        continue

    if number == 0:
        print("Program ended.")
        break

    if number < 0:
        print("Negative numbers are not allowed.")
        continue

    if prime(number):
        print(f"{number} is prime.")
    else:
        print(f"{number} is not prime.")

