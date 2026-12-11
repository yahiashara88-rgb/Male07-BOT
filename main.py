print("===== Male07-BOT =====")
print("البوت جاهز!")

while True:
    msg = input("أنت: ").strip()

    if msg == "اوامر":
        print("الأوامر المتاحة:")
        print("اسم")
        print("هوية")
        print("مساعدة")

    elif msg == "اسم":
        print("اسم البوت: Male07-BOT")

    elif msg == "هوية":
        print("أنا بوت يحيى!")

    elif msg == "خروج":
        print("إلى اللقاء!")
        break

    else:
        print("لم أفهم الأمر.")
