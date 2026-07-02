def get_int():
    while True:
        try:
            num = int(input("\nPlease enter an interger (0 for exit):     "))
            if num == 0:
                break
            elif num < 0:
                print("All negative numbers are not prime.")
            elif num == 1:
                print("1 and 0 are not prime number.")
            else:
                for i in range(2, int(num ** 0.5) + 1):
                    if num % i == 0:
                        print(f"{num} is not a prime number")
                        break
                else:
                    print(f"{num} is a prime number.")
        except ValueError:
            print("\nInvalid input, only integer please.")

get_int()

# correct version
def get_int():
    while True:
        try:
            return int(input("\nEnter number (0 to exit): "))
        except ValueError:
            print("Invalid input, only integer please.")

def is_prime(num):
    if num <= 1:
        return False
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True


while True:
    num = get_int()

    if num == 0:
        print("Exiting program.")
        break
    elif num < 0:
        print("Negative numbers are not prime.")
    elif is_prime(num):
        print(f"{num} is a prime number.")
    else:
        print(f"{num} is not a prime number.")
