for i in range(1, 101):
    print(i," ", end="")
print()
for j in range(2, 51, 2):
    print(j, " ", end="")
print()

num = int(input("Enter a number to get sum of all numbers till it: "))

print(int((num / 2) * (num + 1)))    #better num*(num + 1) // 2

print()

result = int(input("Enter a number :"))
while True:
    if result != 0:
        print(int(result % 10), end="")
        result = int(result / 10) #better result //= 10
    else:
        break