def think(user_message):

    message = user_message.lower()

    if "hello" in message or "dumela" in message:
        return "Dumela! 👋 Welcome to Mmata AI."

    elif "how are you" in message:
        return "Ke teng! I'm doing well. How can I help you today?"

    elif "name" in message:
        return "My name is Mmata AI."

    else:
        return (
            "I'm still learning. Soon I'll understand multiple "
            "South African languages."
        )