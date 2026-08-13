from translator import (
    translate_sentence,
    translation_stats,
    unknown_words
)

from memory import add_word, get_word


def think(user_message):

    message = user_message.lower().strip()

    # -----------------------------
    # Learning Mode
    # -----------------------------

    if message.startswith("teach "):

        try:

            lesson = user_message.replace("teach ", "", 1).strip()

            # ---------------------------------
            # New format:
            # teach word = meaning | language
            # ---------------------------------

            if "|" in lesson:

                word_part, language = lesson.split("|", 1)

                word, meaning = word_part.split("=", 1)

                word = word.strip()

                meaning = meaning.strip()

                language = language.strip()

                add_word(
                    word,
                    meaning,
                    language
                )

                return (
                    f"✅ Thank you!\n\n"
                    f"I've learned:\n"
                    f"{word} → {meaning}\n\n"
                    f"Language: {language}"
                )

            # ---------------------------------
            # Old format:
            # teach word = meaning
            # ---------------------------------

            word, meaning = lesson.split("=", 1)

            word = word.strip()

            meaning = meaning.strip()

            add_word(
                word,
                meaning
            )

            return (
                f"✅ Thank you!\n\n"
                f"I've learned:\n"
                f"{word} → {meaning}"
            )

        except ValueError:

            return (
                "Teaching format is:\n\n"
                "teach word = meaning\n\n"
                "or:\n\n"
                "teach word = meaning | language"
            )

    # -----------------------------
    # Explicit Translation Mode
    # -----------------------------

    if message.startswith("translate "):

        sentence = user_message[len("translate "):].strip()

        if not sentence:

            return (
                "🌍 Please give me a word or sentence "
                "to translate."
            )

        translation = translate_sentence(sentence)

        stats = translation_stats(sentence)

        if stats["unknown"] == 0:

            return (
                f"🌍 Translation:\n\n"
                f"{translation}"
            )

        else:

            missing = unknown_words(sentence)

            return (
                f"🌍 Translation:\n\n"
                f"{translation}\n\n"
                f"⚠️ I don't know yet: "
                f"{', '.join(missing)}"
            )

    # -----------------------------
    # Normal Translation
    # -----------------------------

    translation = translate_sentence(user_message)

    stats = translation_stats(user_message)

    missing = unknown_words(user_message)

    # -----------------------------
    # Brain
    # -----------------------------

    if "hello" in message or "dumela" in message:

        return "Dumela! 👋 Welcome to Mmata AI."

    elif "how are you" in message:

        return (
            "Ke teng! I'm doing well. "
            "How can I help you today?"
        )

    elif "name" in message:

        return "My name is Mmata AI."

    elif stats["known"] == 0:

        return (
            f"I don't know the word(s): "
            f"{', '.join(missing)}.\n\n"
            "Would you like to teach me their meaning?"
        )

    elif stats["unknown"] == 0:

        return (
            f"I understand your sentence.\n\n"
            f"Translation:\n"
            f"{translation}"
        )

    else:

        return (
            f"I partially understood your sentence.\n\n"
            f"Translation:\n"
            f"{translation}\n\n"
            f"I still need to learn: "
            f"{', '.join(missing)}."
        )