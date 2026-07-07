from memory import get_word as get_learned_word

import json
from pathlib import Path

dictionary_path = Path(__file__).parent.parent / "dictionary" / "mmata_dictionary.json"

with open(dictionary_path, "r", encoding="utf-8") as file:
    DICTIONARY = json.load(file)


def get_word(word):

     # Check learned words first
    learned = get_learned_word(word)

    if learned:
        return learned

    # Otherwise use the official dictionary

    return DICTIONARY["lexicon"].get(word.lower())