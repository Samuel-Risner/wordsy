# Checks if the word lengths in the files are correct and removes invalid words from them

import os

LIST_DIR = "public"

amount_processed_files = 0

for file_name in os.listdir(LIST_DIR):
    if not file_name.endswith(".list"): continue

    amount_processed_files += 1

    lines_to_keep = []
    lines_to_discard = []
    word_length = int(file_name.split("-")[1].split(".")[0])

    with open(os.path.join(LIST_DIR, file_name), "r") as d:
        for line in d.readlines():
            beautified_line = line.strip()
            if len(beautified_line) == word_length:
                lines_to_keep.append(f"{beautified_line}\n")
            else:
                lines_to_discard.append(beautified_line)

    if lines_to_keep[-1].endswith("\n"): lines_to_keep[-1] = lines_to_keep[-1][:-1]
    
    with open(os.path.join(LIST_DIR, file_name),"w") as d:
        d.writelines(lines_to_keep)
    
    print(f"Processed file <{file_name}>")
    print(f"\t Discarded words: <{len(lines_to_discard)}>")
    print(f"\t Kept words: <{len(lines_to_keep)}>\n")

print(f"Processed files: <{amount_processed_files}>")