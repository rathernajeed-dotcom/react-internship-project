def second_largest(nums):
    if len(nums) < 2:
        return None
    
    largest = float('-inf')
    second = float('-inf')
    
    for num in nums:
        if num > largest:
            second = largest
            largest = num
        elif num > second and num != largest:
            second = num
    if second == float('-inf'):
        return None

    return second

print("Second largest: ", second_largest([3, 1, 5, 5, 2]))
print("Second largest: ", second_largest([-3, -10, -2]))
print("Second largest: ", second_largest([5]))
