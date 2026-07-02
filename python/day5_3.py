print("Please enter 5 numbers.")

number = []
total = 0
maximum = 0

for i in range(5):
    num = int(input("Enter number: "))
    number.append(num)

    total = total + num

    if i == 0 or num > maximum:
        maximum = num

print("The numbers are: ")
print(number)
print(f"The sum = {total}")
print(f"The highest number is: {maximum}")