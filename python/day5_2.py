print("Please enter 5 numbers.")

number = []
total = 0
for _ in range(5):
    num = int(input("Enter number: "))
    number.append(num)
    total += num

maximum = number[0]
for num in number:
    if num > maximum:
        maximum = num

print("The numbers are :")
print(number)
print(f"Sum of number is: {total}")
print(f"The highest number is: {maximum}")