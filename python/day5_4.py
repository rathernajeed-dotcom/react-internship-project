key = 28
guesses = []

trys = int(input("Get ready to guess the number. Enter the number of guesses you need."))

for i in range(trys):

    num = int(input("Enter the guess: "))
    guesses.append(num)

    if num < key:
        print("Too low")
    elif num > key:
        print("Too high")
    else:
        print("You won")
        break

if i == trys - 1:
    print("Game Over.")
print("Your guesses are :")
print(guesses)
print("The key is 28.")
print(f"Number of attempts: {len(guesses)}")