import json
from pathlib import Path


# Path to the user's personal dictionary
memory_path = Path(__file__).parent.parent / "data" / "katlego.json"


# Load memory when the application starts
if memory_path.exists():

    with open(memory_path, "r", encoding="utf-8") as file:
        LEARNED_WORDS = json.load(file)

else:

    LEARNED_WORDS = {}


def save_memory():

    with open(memory_path, "w", encoding="utf-8") as file:

        json.dump(
            LEARNED_WORDS,
            file,
            indent=4,
            ensure_ascii=False
        )


def add_word(word, meaning):

    LEARNED_WORDS[word.lower()] = {
        "type": "learned",
        "meaning": meaning
    }

    save_memory()


def get_word(word):

    return LEARNED_WORDS.get(word.lower())


def all_words():

    return LEARNED_WORDS