import json

def normalize_json(file_path):
    with open(file_path) as f:
        data = json.load(f)

    keys = list(data.keys())
    length = len(data[keys[0]])

    normalized = []

    for i in range(length):
        row = {}
        for key in keys:
            row[key] = data[key][str(i)]
        row["index"] = i
        row["rating"] = 0
        normalized.append(row)

    return normalized