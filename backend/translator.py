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