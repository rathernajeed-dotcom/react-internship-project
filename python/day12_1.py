#program 1
for i in range(1, 6):

    for j in range(1, i + 1):
        print(j, end="")
    print()
#program 2
for i in range(1, 6):
    print("*" * (6 - i))