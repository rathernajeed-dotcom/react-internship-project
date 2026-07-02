numbers = []
count = 0
while True:
    try:
        num = int(input("Enter numbers of list(0 for exit): "))
        if num == 0:
            break
        numbers.append(num)

        if num % 2 == 0:
            count += 1
    except ValueError:
        print("Invalid input, try again.")
        continue
if len(numbers) > 0:
    even = count
    odd = len(numbers) - even
    print(numbers)
    print("Number of even: ", even)
    print("Number of odd: ", odd)
else: 
    print("You didnt enter any input, thank you.")