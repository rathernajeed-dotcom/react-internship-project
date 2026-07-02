password = "python123"

i = 0
while i < 3:

    key = input("Please enter your password.(enter exit to get out)")
    if key == "exit":
        print("Program ended")
        break
    elif key == password:
        print("Access granted.")
        break
    else:
        i += 1
        print(f"Password is wrong, you have {3-i} attempt left.")

if i == 3:
    print("Account locked")