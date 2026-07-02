def reverse_list(num):
    left = 0
    right = len(num) - 1

    while left < right:

        temp = num[left]
        num[left] = num[right]
        num[right] = temp

        left += 1
        right -= 1
    return num

numbers = [1, 2, 3, 4, 5]
print(numbers)
print("Reverse of list: ", reverse_list(numbers))