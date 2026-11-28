"""Tokenləşdirmə: simvollar, sözlər və sıfırdan yazılmış BPE (bayt cütlərinin kodlaşdırılması)."""
import re
from collections import Counter

from corpus import az_lower, load_corpus

text = load_corpus()
split = int(0.9 * len(text))
train_text, valid_text = text[:split], text[split:]
words = lambda s: re.findall(r"[a-zəğıöüşç0-9]+", s)
train_words, valid_words = words(train_text), words(valid_text)
word_vocab = set(train_words)
oov = sum(w not in word_vocab for w in valid_words) / len(valid_words)
print(f"Sözlər: təlimdə {len(word_vocab):,} fərqli söz; validasiyadakı sözlərin {oov:.1%}-i lüğətdə yoxdur (OOV)")


def learn_bpe(word_counts, n_merges):
    """Hər söz ▁ ilə başlayan simvollar ardıcıllığıdır; ən tez-tez qonşu cütü ardıcıl birləşdiririk."""
    vocab = {tuple("▁" + w): c for w, c in word_counts.items()}
    merges = []
    for _ in range(n_merges):
        pairs = Counter()
        for symbols, c in vocab.items():
            for a, b in zip(symbols, symbols[1:]):
                pairs[a, b] += c
        if not pairs:
            break
        best = max(pairs, key=pairs.get)
        merges.append(best)
        new_vocab = {}
        for symbols, c in vocab.items():
            out, i = [], 0
            while i < len(symbols):
                if i < len(symbols) - 1 and (symbols[i], symbols[i + 1]) == best:
                    out.append(symbols[i] + symbols[i + 1])
                    i += 2
                else:
                    out.append(symbols[i])
                    i += 1
            new_vocab[tuple(out)] = c
        vocab = new_vocab
    return merges


def bpe_encode(word, merges):
    symbols = list("▁" + word)
    for a, b in merges:                                   # birləşmələri öyrənildiyi sıra ilə tətbiq edirik
        i, out = 0, []
        while i < len(symbols):
            if i < len(symbols) - 1 and symbols[i] == a and symbols[i + 1] == b:
                out.append(a + b)
                i += 2
            else:
                out.append(symbols[i])
                i += 1
        symbols = out
    return symbols


merges = learn_bpe(Counter(train_words), 600)
print("İlk 12 birləşmə:", ", ".join(a + "+" + b for a, b in merges[:12]))
base = sorted(set("".join(train_words)) | {"▁"})
print(f"BPE lüğəti: {len(base)} baza simvol + {len(merges)} birləşmə = {len(base) + len(merges)} token")

for w in ["öyrənmə", "modellərin", "transformerlərdən", "çatbotlarımızla"]:
    print(f"  {w:<18} → {' '.join(bpe_encode(az_lower(w), merges))}")

sample = valid_words[:2000]
n_bpe = sum(len(bpe_encode(w, merges)) for w in sample)
n_chars = sum(len(w) + 1 for w in sample)
print(f"\nValidasiyanın ilk 2000 sözü: simvollarla {n_chars:,} token, BPE ilə {n_bpe:,} token "
      f"({n_chars / n_bpe:.1f} dəfə qısa), sözlərlə {len(sample):,} token (lakin OOV problemi ilə)")
