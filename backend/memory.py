import json
from pathlib import Path
from datetime import date


# =========================================
# MEMORY FILE
# =========================================

memory_path = (
    Path(__file__).parent.parent
    / "data"
    / "katlego.json"
)


# =========================================
# LOAD MEMORY
# =========================================

if memory_path.exists():

    with open(memory_path, "r", encoding="utf-8") as file:

        LEARNED_WORDS = json.load(file)

else:

    LEARNED_WORDS = {}


# =========================================
# SAVE MEMORY
# =========================================

def save_memory():

    with open(memory_path, "w", encoding="utf-8") as file:

        json.dump(
            LEARNED_WORDS,
            file,
            indent=4,
            ensure_ascii=False
        )


# =========================================
# ADD WORD
# =========================================

def add_word(word, meaning, language=None):

    word = word.strip().lower()

    meaning = meaning.strip()

    word_data = {
        "type": "learned",
        "meaning": meaning,
        "learned_at": date.today().isoformat()
    }

    if language:

        word_data["language"] = language.strip()

    LEARNED_WORDS[word] = word_data

    save_memory()


# =========================================
# GET WORD
# =========================================

def get_word(word):

    return LEARNED_WORDS.get(word.lower())


# =========================================
# GET ALL WORDS
# =========================================

def all_words():

    return LEARNED_WORDS