from brain import think
from memory import all_words
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import date, timedelta


app = Flask(__name__)

CORS(app)


# =========================================
# CHAT
# =========================================

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data["message"]

    reply = think(user_message)

    return jsonify({
        "reply": reply
    })


# =========================================
# LEARNED WORDS
# =========================================

@app.route("/words", methods=["GET"])
def words():

    return jsonify(all_words())


# =========================================
# STATISTICS
# =========================================

@app.route("/stats", methods=["GET"])
def stats():

    learned_words = all_words()

    # -----------------------------------------
    # Words learned
    # -----------------------------------------

    words_learned = len(learned_words)


    # -----------------------------------------
    # Languages
    # -----------------------------------------

    languages = set()

    for word_data in learned_words.values():

        language = word_data.get("language")

        if language:

            languages.add(language.strip().lower())


    languages_count = len(languages)


    # -----------------------------------------
    # Learning dates
    # -----------------------------------------

    learning_dates = set()

    for word_data in learned_words.values():

        learned_at = word_data.get("learned_at")

        if learned_at:

            learning_dates.add(learned_at)


    # -----------------------------------------
    # Day streak
    # -----------------------------------------

    streak_count = 0

    today = date.today()

    current_day = today

    while current_day.isoformat() in learning_dates:

        streak_count += 1

        current_day -= timedelta(days=1)


    # -----------------------------------------
    # Response
    # -----------------------------------------

    return jsonify({

        "wordsLearned": words_learned,

        "languagesCount": languages_count,

        "streakCount": streak_count

    })


# =========================================
# START SERVER
# =========================================

if __name__ == "__main__":

    app.run(debug=True)