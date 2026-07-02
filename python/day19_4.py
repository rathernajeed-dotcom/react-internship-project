def remove_dublicates(nums):
    unique = []

    for num in nums:
        if num not in unique:
            unique.append(num)
    
    return unique

data = [3, -1, 4, -1, 5, -9, 2, 6, 5]
print("Without Dublicates: ", remove_dublicates(data))