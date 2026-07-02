numbers = []

for i in range(5):
    num = int(input("Enter number:"))
    numbers.append(num)

largest = numbers[0]

for n in numbers:
    if n > largest:
        largest = n

print("Largest: ", largest)