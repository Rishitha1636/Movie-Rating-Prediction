import pandas as pd


def clean_year(value):
    try:
        return int(str(value).replace("(", "").replace(")", "").strip())
    except:
        return None


def clean_duration(value):
    try:
        return int(str(value).replace("min", "").strip())
    except:
        return None


def clean_votes(value):
    try:
        return int(str(value).replace(",", "").strip())
    except:
        return None


def create_feature_dataframe(data):
    return pd.DataFrame(
        [
            {
                "Genre": data.get("Genre", ""),
                "Director": data.get("Director", ""),
                "Actor 1": data.get("Actor 1", ""),
                "Duration": clean_duration(data.get("Duration")),
                "Votes": clean_votes(data.get("Votes")),
                "Year": clean_year(data.get("Year"))
            }
        ]
    )


def engineer_features(df):
    df = df.copy()

    if "Duration" in df.columns:
        df["Duration"] = pd.to_numeric(
            df["Duration"],
            errors="coerce"
        )

    if "Votes" in df.columns:
        df["Votes"] = pd.to_numeric(
            df["Votes"],
            errors="coerce"
        )

    if "Year" in df.columns:
        df["Year"] = pd.to_numeric(
            df["Year"],
            errors="coerce"
        )

    if "Genre" in df.columns:
        df["Genre_Count"] = (
            df["Genre"]
            .fillna("")
            .astype(str)
            .apply(lambda x: len(x.split(",")))
        )

    if "Director" in df.columns:
        df["Director_Length"] = (
            df["Director"]
            .fillna("")
            .astype(str)
            .apply(len)
        )

    if "Actor 1" in df.columns:
        df["Actor_Name_Length"] = (
            df["Actor 1"]
            .fillna("")
            .astype(str)
            .apply(len)
        )

    return df


def prepare_prediction_input(data):
    df = create_feature_dataframe(data)
    df = engineer_features(df)

    return df