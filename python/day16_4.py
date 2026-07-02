numbers = [5, 3, 8, 2, 9, 7, 1, 6, 4, 10, 13]

print(numbers)
print(f"First number is: {numbers[0]}")
print(f"Last number is : {numbers[(len(numbers) - 1)]}")
print(f"Size of list: {len(numbers)}")
total = 0

def is_prime(num):
    if num < 2:
        return False
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True

count_prime = 0
for i in range(len(numbers)):   #for num in numbers
   # print(numbers[i])
    if numbers[i] % 2 == 0:
        print(f"Even: {numbers[i]}")

    total += numbers[i]

    if is_prime(numbers[i]):
        count_prime += 1

    if i == 0:
        largest = numbers[i]
        smallest = numbers[i]
    if largest < numbers[i]:
        largest = numbers[i]
    if smallest > numbers[i]:
        smallest = numbers[i]
    
print(f"Sum of numbers in list is: {total}")
print(f"Total number of prime: {count_prime}")
print(f"Smallest number in list is: {smallest}")
print(f"Largest number in list is: {largest}")