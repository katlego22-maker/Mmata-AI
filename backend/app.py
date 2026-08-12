from brain import think
from memory import all_words
from flask import Flask, request, jsonify
from flask_cors import CORS


app = Flask(__name__)

CORS(app)


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data["message"]

    reply = think(user_message)

    return jsonify({
        "reply": reply
    })


@app.route("/words", methods=["GET"])
def words():

    return jsonify(all_words())


@app.route("/stats", methods=["GET"])
def stats():

    learned_words = all_words()

    words_learned = len(learned_words)

    return jsonify({
        "wordsLearned": words_learned,
        "languagesCount": 0,
        "streakCount": 0
    })


if __name__ == "__main__":

    app.run(debug=True)