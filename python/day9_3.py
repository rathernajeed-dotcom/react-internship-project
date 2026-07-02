while True:
    operation = input("""Enter following letters for different opperation: 
                      A for addition  
                      S for subtraction 
                      M for multiplication
                      D for division 
                      Or pess E to exit.""")

    if operation == "E":
        break
    if operation not in ["A", "S", "M", "D"]:
        print("Invalid Operation, Try 'A' 'S' 'M' 'D' or 'E' for exit.")
    else:
        num1 = int(input("Enter first number: "))
        num2 = int(input("Enter 2nd number: "))

        if operation == "A":
            print(f"Sum of numbers is: {num1 + num2}")
        elif operation == "S":
            print(f"Subtraction of numbers is: {num1 - num2}")
        elif operation == "M":
            print(f"Multiplication of numbers is: {num1 * num2}")
        elif operation == "D":
            if num2 == 0:
                print("Can't divide by zero.")
            else:
                print(f"Division of numbers is: {round(num1 / num2, 2)}")
    