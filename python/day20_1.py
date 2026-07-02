numbers = [10, 20, 30, 40, 50]
left = 0 
right = len(numbers) - 1
print(numbers)
while left < right:
    #numbers[left], numbers[right] = numbers[right], numbers[left]
    temp = numbers[left]
    numbers[left] = numbers[right]
    numbers[right] = temp 

    left += 1
    right -= 1

print("Reversed list: ", numbers)