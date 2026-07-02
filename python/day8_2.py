print("Please enter numbers till 0.")

total = 0
count = 0
even_count = 0
odd_count = 0

largest = float("-inf")
smallest = float("inf")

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
    
    if largest < num:
        largest = num
    if smallest > num:
        smallest = num

if count == 0:
    print("You have not entered any number.")
else:
    average = round(total / count, 2)
    print(f"Largest number entered is: {largest}")
    print(f"Smallest number entered is: { smallest}")
    print(f"Total numbers entered is: {count}")
    print(f"Sum of numbers is: {total}")
    print(f"Average of numbers is: {average}")
    print(f"Even numbers entered is: {even_count}")
    print(f"Odd numbers entered is: {odd_count}")