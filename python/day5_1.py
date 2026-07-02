print("Please enter 5 numbers.")

numbers = []
total = 0
maximum = 0

i = 0
while i < 5:
    num = int(input("Enter number: "))
    numbers.append(num)

    total = total + num

    if i == 0 or num > maximum:
        maximum = num
    i += 1
    
print("The given numbers are:")
print(num)
print(f"Sum of numbers is : {total}")
print(f"Maximun value entered is {maximum}")