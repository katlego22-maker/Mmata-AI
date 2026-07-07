# Temporary in-memory dictionary

LEARNED_WORDS = {}


def add_word(word, meaning):

    LEARNED_WORDS[word.lower()] = {
        "type": "learned",
        "meaning": meaning
    }


def get_word(word):

    return LEARNED_WORDS.get(word.lower())


def all_words():

    return LEARNED_WORDS