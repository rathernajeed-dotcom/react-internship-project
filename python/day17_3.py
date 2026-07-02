numbers = []

def is_prime(num):
    if num < 2:
        return False
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True

while True:
    try:
        num = int(input("Enter number:"))

    except ValueError:
        print("Invalid input, try again.")
        continue
        
    if num == 0:
        break
    numbers.append(num)


print("Prime numbers you entered: ")
for j in range(int(len(numbers))):
    if is_prime(numbers[j]):
        print(numbers[j], " ", end="")