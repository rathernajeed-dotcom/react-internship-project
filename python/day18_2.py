numbers = []
while True:
    try:
        num = int(input("Enter members of list(0 for exit): "))
        if num == 0:
            break
        numbers.append(num)

    except ValueError:
        print("Invalid input, try again.")
        continue
if len(numbers) > 0:
    left = 0
    right = len(numbers) - 1
    while left < right:
        if numbers[left] != numbers[right]:
            print(f"Given list {numbers} is not palindrome list.")
            break
        left += 1
        right -= 1
    else:
        print(f"The given list {numbers} is palindrome list.")
else:
    print("You didn't enter any input, Thank you.")