print("Please enter numbers till -1")

count = 0
count_positive = 0
count_negative = 0
count_neutral = 0
count_odd = 0
count_even = 0
negative_sum = 0
positive_sum = 0

while True:
    num = int(input("Enter a number: "))

    if num == -1:
        break
    
    count += 1

    if num % 2 == 0:
        count_even += 1
    else:
        count_odd += 1

    if num < 0:
        count_negative += 1
        negative_sum += num
    elif num > 0:
        count_positive += 1
        positive_sum += num
    else:
        count_neutral += 1
if count == 0:
    print("You have not entered any number.")
else:
    print(f"Total numbers entered: {count}")
    print(f"Positive numbers entered: {count_positive}")
    print(f"Negative numbers entered is: {count_negative}")
    print(f"Sum of positive is: {positive_sum}")
    print(f"Sum of negative is: {negative_sum}")
    print(f"Odd numbers entered is: {count_odd}")
    print(f"Even number entered is: {count_even}")
    print(f"Neutral numbers entered is: {count_neutral}")