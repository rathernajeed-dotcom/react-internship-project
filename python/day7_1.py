print("PLease enter 5 number.")

total = 0

for i in range(5):
    num = int(input("Enter the number:"))

    total += num

    if i == 0:
        largest = num
        smallest = num
    else:
        if largest < num:
            largest = num
        if smallest > num:
            smallest = num

average = total / 5
print(f"Largest number is: {largest}")
print(f"Smallest numberis {smallest}")
print(f"Sum of numbers is: {total}")
print(f"Average of number is: {average}")