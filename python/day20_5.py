numbers = []
smallest = float('inf')
while True:
    try:
        num = int(input("Enter numbers(0 for exit): "))
        if num == 0:
            break
    
        numbers.append(num)
        if num < smallest:
            smallest = num
    except ValueError:
        print("invalid input, try again.")
        continue

print(numbers)
print("Smallest number is: ", smallest)