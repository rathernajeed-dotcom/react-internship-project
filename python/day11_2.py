num = int(input("Please enter a positive number to get its table."))

if num > 0:
    for i in range(1, num + 1):

        for j in range(1, num + 1):
            print(f"{i} * {j} = {(i * j)}")

        print()
else:
    print("Invalid input")