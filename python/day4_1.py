birth_year = int(input("Please enter your birth year"))

age = 2026 - birth_year

if age < 0:
    print("Invalid input.")
elif age < 18:
    print("Focus on growth.")
else:
    print("You are an adult.")

print("you are ", age, " years old.")
print(f"you are {age} years old")