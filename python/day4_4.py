key = 7
i = 0

while i < 5:

    num = int(input("Enter a number."))
    i += 1
    if num < key:
        print(f"Too low, {5 - i} attempts left.")
    elif num > key:
        print(f"Too high, {5 - i} attempts left.")
    else:
        print("You win")
        break
if i == 5:
    print("Game Over")