from translator import analyze_sentence, translate_sentence

print("===== WORD ANALYSIS =====\n")

result = analyze_sentence("Ke batla metsi mmata")

for item in result:
    print(item)

print("\n===== TRANSLATION =====\n")

translation = translate_sentence("Ke batla metsi mmata")

print(translation)