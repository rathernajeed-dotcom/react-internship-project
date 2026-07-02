key = 12
max_tries = 5

for i in range(max_tries):
    guess = int(input("Please enter your guess."))
    if guess < key:
        print("Too low")
    elif guess > key:
        print("Too High")
    else:
        print("You win")
        print(f"Number of guesses: {i + 1}")
        break
else:
    print("You lose. Game over")
    
# Today i coded while keeping my streak. Small steps, but i'm moving forward.