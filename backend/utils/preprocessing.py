import pandas as pd


def clean_year_column(df):
    if "Year" in df.columns:
        df["Year"] = (
            df["Year"]
            .astype(str)
            .str.extract(r"(\d{4})")[0]
        )

        df["Year"] = pd.to_numeric(
            df["Year"],
            errors="coerce"
        )

    return df


def clean_duration_column(df):
    if "Duration" in df.columns:
        df["Duration"] = (
            df["Duration"]
            .astype(str)
            .str.replace("min", "", regex=False)
            .str.strip()
        )

        df["Duration"] = pd.to_numeric(
            df["Duration"],
            errors="coerce"
        )

    return df


def clean_votes_column(df):
    if "Votes" in df.columns:
        df["Votes"] = (
            df["Votes"]
            .astype(str)
            .str.replace(",", "", regex=False)
            .str.strip()
        )

        df["Votes"] = pd.to_numeric(
            df["Votes"],
            errors="coerce"
        )

    return df


def clean_rating_column(df):
    if "Rating" in df.columns:
        df["Rating"] = pd.to_numeric(
            df["Rating"],
            errors="coerce"
        )

    return df


def fill_missing_values(df):
    text_columns = [
        "Genre",
        "Director",
        "Actor 1",
        "Actor 2",
        "Actor 3",
        "Name"
    ]

    for column in text_columns:
        if column in df.columns:
            df[column] = df[column].fillna("Unknown")

    numeric_columns = [
        "Duration",
        "Votes",
        "Year"
    ]

    for column in numeric_columns:
        if column in df.columns:
            df[column] = df[column].fillna(
                df[column].median()
            )

    return df


def remove_duplicates(df):
    return df.drop_duplicates()


def remove_invalid_rows(df):
    required_columns = [
        "Genre",
        "Director",
        "Actor 1",
        "Duration",
        "Votes",
        "Year",
        "Rating"
    ]

    existing_columns = [
        col
        for col in required_columns
        if col in df.columns
    ]

    return df.dropna(
        subset=existing_columns
    )


def preprocess_dataframe(df):
    df = df.copy()

    df = clean_year_column(df)
    df = clean_duration_column(df)
    df = clean_votes_column(df)
    df = clean_rating_column(df)

    df = fill_missing_values(df)
    df = remove_duplicates(df)
    df = remove_invalid_rows(df)

    return df.reset_index(drop=True)


def load_and_preprocess(csv_path):
    df = pd.read_csv(csv_path)
    return preprocess_dataframe(df)