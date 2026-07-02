for i in range(1, 6):

    for j in range(1, i + 1):
        print(j, end="")

    print()

print()

for f in range(6, 1, -1):

    for g in range(1, f):
        print(g, end="")
    
    print()

print()

for x in range(1, 6):

    print("*" * x)

print()

for q in range(1, 6):

    print("*" * (6 - q))

print()

for i in range(1, 6):
    for j in range(i, 6):
        print("*", end="")
    print()

print()

for i in range(1, 6):
    for j in range(1, 6 - i):
        print("*", end="")
    print()

print()
