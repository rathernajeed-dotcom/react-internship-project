print("Please enter numbers till 0.")

total = 0
count = 0

while True:
    num = int(input("Enter a number:"))

    if num == 0:
        break

    total += num
    count += 1

    if count ==1:
        largest = num
        smallest = num

    if largest < num:
        largest = num
    if smallest > num:
        smallest = num

if count == 0:
    print("You have not entered any number.")
else:
    average = round(total / count, 2)
    print(f"Total numbers entered: {count}")
    print(f"Sum of total number is: {total}")
    print(f"Largest number entered is: {largest}")
    print(f"Smallest number entered is: {smallest}")
    print(f"Average of numbers is: {average}")