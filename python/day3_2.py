num = int(input("Please enter a number."))

if num < 0:
    print("It is a negative number.")
elif num == 0:
    print("It is zero.")
else:
    print("It is a positive number.")
if num%2 == 0:
    print("The number is even.")
else:
    print("The number is odd.")