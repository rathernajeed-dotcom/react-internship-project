'''numbers = [1, 2, 3, 4, 5]
temp = 0
size = len(numbers)
print(size)
for j in range(3):
    for i in range(5):
        temp = numbers[i]
        if i + 1 < size:
            numbers[i +1] = numbers[size - 1]
            numbers[size - 1] = temp
            size -= 1
print(numbers)'''
numbers = [1, 2, 3, 4, 5]
left = 0
right = len(numbers) - 1
while left < right:
    ''' temp = numbers[left]
    numbers[left] = numbers[right]
    numbers[right] = temp'''
    numbers[left], numbers[right] = numbers[right], numbers[left]
    left += 1
    right -= 1

print(numbers)
numbers = [1, 2, 3, 4, 5]
reversed_list = []

for num in numbers:
    reversed_list = [num] + reversed_list

print(reversed_list)
numbers = [1, 2, 3, 4, 5]
reversed_list = []

for i in range(len(numbers) - 1, -1, -1):
    reversed_list.append(numbers[i])

print(reversed_list)
