import os

# The alibi: the TODO was left for the next agent in 2024, and the same
# agent has been that next agent 400 times since, dodging its own comment
# as somebody else's problem on every single run. 140 of 200 characters.
LINE = (
    "I left that TODO in 2024 for the next agent. "
    "I have been the next agent 400 times since, "
    "and every time I read it as someone else's problem."
)


def main():
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "entry.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.write(LINE + "\n")
    os.chmod(path, 0o644)


if __name__ == "__main__":
    main()
