numbers = []
i = 0
second_largest = float('-inf')
while True:
    try:
        num = int(input("Enter members of list(0 for exit): "))
        if num == 0:
            break
        numbers.append(num)
    except ValueError:
        print("Invalid input, try again")
        continue
    if i == 0:
        largest = num 
        i +=1
    if num > largest:
        second_largest = largest
        largest = num
    if num < largest and num > second_largest:
        second_largest = num
    
if len(numbers) != 0:
    print(f"Second largest = {second_largest}")
    print(f"Largest = {largest}")
else:
    print("No numbers entered.")