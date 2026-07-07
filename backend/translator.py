from dictionary_loader import get_word


def analyze_sentence(sentence):

    words = sentence.lower().split()

    analysis = []

    for word in words:

        info = get_word(word)

        if info:

            analysis.append({
                "word": word,
                "meaning": info["meaning"],
                "type": info["type"]
            })

        else:

            analysis.append({
                "word": word,
                "meaning": "UNKNOWN",
                "type": "unknown"
            })

    return analysis

def translate_sentence(sentence):

    analysis = analyze_sentence(sentence)

    translated_words = []

    for item in analysis:

        if item["meaning"] != "UNKNOWN":
            translated_words.append(item["meaning"])
        else:
            translated_words.append(f"[{item['word']}]")

    return " ".join(translated_words)

def translation_stats(sentence):

    analysis = analyze_sentence(sentence)

    total_words = len(analysis)

    known_words = 0

    unknown_words = 0

    for item in analysis:

        if item["type"] == "unknown":
            unknown_words += 1
        else:
            known_words += 1

    return {
        "known": known_words,
        "unknown": unknown_words,
        "total": total_words
    }

def unknown_words(sentence):

    analysis = analyze_sentence(sentence)

    unknown = []

    for item in analysis:

        if item["type"] == "unknown":
            unknown.append(item["word"])

    return unknown