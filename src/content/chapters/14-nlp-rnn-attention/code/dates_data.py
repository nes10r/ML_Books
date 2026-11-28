"""Tarix çevirmə tapşırığı: sözlərlə yazılmış tarix → ISO format (məs. “on beş mart iki min iyirmi dörd” → “2024-03-15”)."""
import random

import torch

UNITS = ["", "bir", "iki", "üç", "dörd", "beş", "altı", "yeddi", "səkkiz", "doqquz"]
TENS = ["", "on", "iyirmi", "otuz", "qırx", "əlli", "altmış", "yetmiş", "səksən", "doxsan"]
MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"]


def number_words(n):
    """1–2099 arası ədədlər sözlə (Azərbaycan dilində)."""
    parts = []
    if n >= 1000:
        parts.append("min" if n // 1000 == 1 else f"{UNITS[n // 1000]} min")
        n %= 1000
    if n >= 100:
        parts.append("yüz" if n // 100 == 1 else f"{UNITS[n // 100]} yüz")
        n %= 100
    if n >= 10:
        parts.append(TENS[n // 10])
        n %= 10
    if n:
        parts.append(UNITS[n])
    return " ".join(parts)


def sample(rng):
    y, m, d = rng.randint(1950, 2049), rng.randint(1, 12), rng.randint(1, 28)
    return f"{number_words(d)} {MONTHS[m - 1]} {number_words(y)}", f"{y:04d}-{m:02d}-{d:02d}"


def make(n, seed):
    rng = random.Random(seed)
    return [sample(rng) for _ in range(n)]


IN_CHARS = sorted(set("".join(number_words(i) for i in range(1, 2100)) + "".join(MONTHS) + " "))
OUT_CHARS = list("0123456789-")
PAD, SOS, EOS = 0, 1, 2
in_stoi = {c: i + 1 for i, c in enumerate(IN_CHARS)}          # 0 = doldurma
out_stoi = {c: i + 3 for i, c in enumerate(OUT_CHARS)}        # 0 doldurma, 1 başlanğıc, 2 son
out_itos = {i: c for c, i in out_stoi.items()}


def encode_batch(pairs):
    src = [torch.tensor([in_stoi[c] for c in s]) for s, _ in pairs]
    tgt = [torch.tensor([SOS] + [out_stoi[c] for c in t] + [EOS]) for _, t in pairs]
    pad = lambda seqs: torch.nn.utils.rnn.pad_sequence(seqs, batch_first=True, padding_value=PAD)
    return pad(src), torch.tensor([len(s) for s in src]), pad(tgt)


def decode(ids):
    out = []
    for i in ids:
        if i == EOS:
            break
        out.append(out_itos.get(int(i), "?"))
    return "".join(out)


def train_seq2seq(model, train_pairs, epochs=10, lr=3e-3, batch_size=64, seed=0):
    """Müəllim məcburiyyəti (teacher forcing): dekodlayıcıya həqiqi əvvəlki simvol verilir."""
    torch.manual_seed(seed)
    opt = torch.optim.Adam(model.parameters(), lr=lr)
    rng = random.Random(seed)
    for _ in range(epochs):
        model.train()
        rng.shuffle(train_pairs)
        for i in range(0, len(train_pairs), batch_size):
            src, lengths, tgt = encode_batch(train_pairs[i:i + batch_size])
            logits = model(src, lengths, tgt[:, :-1])                       # giriş: <sos> + hədəf (son simvolsuz)
            loss = torch.nn.functional.cross_entropy(logits.reshape(-1, logits.shape[-1]), tgt[:, 1:].reshape(-1), ignore_index=PAD)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            opt.step()
            opt.zero_grad()
    return model


def exact_match(model, pairs, decode_fn):
    model.eval()
    correct = 0
    with torch.no_grad():
        for i in range(0, len(pairs), 200):
            chunk = pairs[i:i + 200]
            src, lengths, _ = encode_batch(chunk)
            preds = decode_fn(model, src, lengths)
            correct += sum(p == t for p, (_, t) in zip(preds, chunk))
    return correct / len(pairs)
