print("PLease enter number untill you enter 0.")

total = 0
even_count = 0
odd_count = 0
count = 0

while True:
    num = int(input("Enter the number:"))

    if num == 0:
        break

    total += num
    count += 1

    if num % 2 == 0:
        even_count += 1
    else:
        odd_count += 1

    if count == 1:
        largest = num
        smallest = num
    else:
        if largest < num:
            largest = num
        if smallest > num:
            smallest = num

average = round(total / count, 2)
if count > 0:
    print(f"Largest number is: {largest}")
    print(f"Smallest numberis {smallest}")
    print(f"Sum of numbers is: {total}")
    print(f"Average of numbers is: {average}")
    print(f"Even numbers: {even_count}")
    print(f"Odd numbers: {odd_count}")
    print(f"Total numbers enters: {count}")
else:
    print("No numbers were Entered")



