count_even = 0
count_odd = 0

for i in range(10):
    num = int(input("Enter number: "))

    if num % 2 == 0:
        count_even += 1
    else:
        count_odd += 1

print(f"Number of even numbers is {count_even} \nAnd number of odd numbers is {count_odd}.")