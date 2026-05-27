INPUT_FILE = "input.txt"
OUTPUT_FILE = "output.txt"

def main():
    with open(INPUT_FILE) as in_f, open(OUTPUT_FILE, 'w') as out_f:
        seen_lines = 0
        nums_sum = 0
        for line in in_f:
            line = line.rstrip("\n")
            if not line:
                continue
            nums_sum += sum(map(int, line.split(",")))
            seen_lines += 1
            if seen_lines == 2:
                out_f.write(f"{nums_sum}\n")
                seen_lines = 0
                nums_sum = 0
        if seen_lines > 0:
            out_f.write(f"{nums_sum}\n")

if __name__ == "__main__":
    main()