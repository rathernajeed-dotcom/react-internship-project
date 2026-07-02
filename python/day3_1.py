age = int(input("Please enter your age."))


if age < 0:
    print("Invalid age")
elif age <= 12:
    print("Child")
elif age <= 20:
    print("Teen")
elif age <= 59:
    print("Adult")
elif age >60:
    print("Senior")