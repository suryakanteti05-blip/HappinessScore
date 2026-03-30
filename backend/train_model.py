import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
import pickle
import os

csv_path = os.path.join("dataset", "happiness.csv")
df = pd.read_csv(csv_path)

X = df[
    [
        "Age",
        "Gender",
        "Daily_Screen_Time(hrs)",
        "Sleep_Quality(1-10)",
        "Stress_Level(1-10)",
        "Days_Without_Social_Media",
        "Exercise_Frequency(week)",
        "Social_Media_Platform"
    ]
]

y = df["Happiness_Index(1-10)"]

categorical_cols = ["Gender", "Social_Media_Platform"]

preprocessor = ColumnTransformer(
    transformers=[
        ("cat", OneHotEncoder(handle_unknown='ignore'), categorical_cols)
    ],
    remainder="passthrough"
)

model = Pipeline(
    steps=[
        ("preprocess", preprocessor),
        ("rf", RandomForestRegressor(n_estimators=200, random_state=42))
    ]
)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model.fit(X_train, y_train)

pickle.dump(model, open("model.pkl", "wb"))

print("Model trained & saved!")
