def second_largest(nums):
    largest = float('-inf')
    second_largest = float('-inf')
    for num in nums:
        if num > largest:
            second_largest = largest
            largest = num
        elif num != largest and num > second_largest:
            second_largest = num
    return second_largest

print("Second Largest: ", second_largest([4, 7, 2, 9, 5]))
print("Second Largest: ", second_largest([5, 4, 3, 2]))
print("Second Largest: ", second_largest([-10, -3, -5, -7]))
print("Second Largest: ", second_largest([1, 1 ,2, 2, 3]))