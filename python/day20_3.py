numbers = [0, 1, 0, 3, 12]
    
print(numbers)

sorted = []
count_zero = 0
for num in numbers:
    if num == 0:
        count_zero += 1
    if num != 0:
        sorted.append(num)

for k in range(count_zero):
    zero = 0
    sorted.append(zero)

print(sorted)