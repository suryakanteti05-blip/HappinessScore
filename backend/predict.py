import sys
import pickle
import pandas as pd

model = pickle.load(open("model.pkl", "rb"))

Age = float(sys.argv[1])
Gender = sys.argv[2]
Screen = float(sys.argv[3])
Sleep = float(sys.argv[4])
Stress = float(sys.argv[5])
Days = float(sys.argv[6])
Exercise = float(sys.argv[7])
Platform = sys.argv[8]

df = pd.DataFrame([{
    "Age": Age,
    "Gender": Gender,
    "Daily_Screen_Time(hrs)": Screen,
    "Sleep_Quality(1-10)": Sleep,
    "Stress_Level(1-10)": Stress,
    "Days_Without_Social_Media": Days,
    "Exercise_Frequency(week)": Exercise,
    "Social_Media_Platform": Platform
}])

pred = model.predict(df)[0]

print(round(pred, 2))
