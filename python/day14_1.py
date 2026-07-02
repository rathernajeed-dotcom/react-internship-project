def get_int():
    while True:
        try:
            num = int(input("\nPlease enter an interger:     "))
            break
        except ValueError:
            print("\nInvalid input, only integer please.")

get_int()

#correct version: funtion must return not just sit around
def get_int():
    while True:
        try:
            num = int(input("\nPlease enter an integer: "))
            return num
        except ValueError:
            print("Invalid input, only integer please.")

number = get_int()
