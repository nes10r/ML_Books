"""Kodlayıcı–dekodlayıcı (diqqətsiz): müəllim məcburiyyəti, acgöz dekodlama və şüa axtarışı."""
import torch
import torch.nn as nn
import torch.nn.functional as F

from dates_data import EOS, IN_CHARS, OUT_CHARS, SOS, decode, encode_batch, exact_match, make, train_seq2seq


class Seq2Seq(nn.Module):
    def __init__(self, hidden=128):
        super().__init__()
        self.src_embed = nn.Embedding(len(IN_CHARS) + 1, 32, padding_idx=0)
        self.encoder = nn.GRU(32, hidden, batch_first=True)
        self.tgt_embed = nn.Embedding(len(OUT_CHARS) + 3, 32, padding_idx=0)
        self.decoder = nn.GRU(32, hidden, batch_first=True)
        self.out = nn.Linear(hidden, len(OUT_CHARS) + 3)

    def encode(self, src, lengths):
        packed = nn.utils.rnn.pack_padded_sequence(self.src_embed(src), lengths, batch_first=True, enforce_sorted=False)
        _, h = self.encoder(packed)
        return h                                              # bütün cümlə → tək vektor (darboğaz!)

    def forward(self, src, lengths, tgt_in):
        z, _ = self.decoder(self.tgt_embed(tgt_in), self.encode(src, lengths))
        return self.out(z)

    def step(self, token, h):
        z, h = self.decoder(self.tgt_embed(token), h)
        return F.log_softmax(self.out(z[:, -1]), dim=-1), h


def greedy(model, src, lengths, max_len=12):
    h = model.encode(src, lengths)
    token = torch.full((len(src), 1), SOS)
    outs = []
    for _ in range(max_len):
        logp, h = model.step(token, h)
        token = logp.argmax(-1, keepdim=True)                 # hər addımda ən ehtimallı simvol
        outs.append(token)
    return [decode(row) for row in torch.cat(outs, 1)]


def beam_search(model, src, lengths, k=3, max_len=12):
    results = []
    for b in range(len(src)):
        h = model.encode(src[b:b + 1], lengths[b:b + 1])
        beams = [([SOS], 0.0, h)]                              # (ardıcıllıq, log-ehtimal, gizli vəziyyət)
        for _ in range(max_len):
            candidates = []
            for seq, score, hb in beams:
                if seq[-1] == EOS:
                    candidates.append((seq, score, hb))
                    continue
                logp, h2 = model.step(torch.tensor([[seq[-1]]]), hb)
                top = logp[0].topk(k)
                candidates += [(seq + [int(i)], score + float(v), h2) for v, i in zip(top.values, top.indices)]
            beams = sorted(candidates, key=lambda c: c[1], reverse=True)[:k]   # ən yaxşı k namizəd saxlanılır
            if all(s[-1] == EOS for s, _, _ in beams):
                break
        results.append(decode(beams[0][0][1:]))
    return results


train, test = make(12000, seed=1), make(1000, seed=2)
print("Nümunə:", train[0][0], "→", train[0][1])
torch.manual_seed(0)
model = train_seq2seq(Seq2Seq(), train, epochs=10)
print(f"Diqqətsiz kodlayıcı–dekodlayıcı ({sum(p.numel() for p in model.parameters()):,} parametr):")
print(f"  acgöz dekodlama:      tam uyğunluq = {exact_match(model, test, greedy):.3f}")
print(f"  şüa axtarışı (k = 3): tam uyğunluq = {exact_match(model, test[:300], beam_search):.3f} (ilk 300 test nümunəsi)")
print(f"  eyni 300 nümunədə acgöz: {exact_match(model, test[:300], greedy):.3f}")
torch.manual_seed(0)
big = train_seq2seq(Seq2Seq(hidden=200), train, epochs=10)
print(f"Daha böyük diqqətsiz model ({sum(p.numel() for p in big.parameters()):,} parametr): "
      f"acgöz tam uyğunluq = {exact_match(big, test, greedy):.3f}")
long_, short = [p for p in test if len(p[0]) >= 40], [p for p in test if len(p[0]) < 30]
print(f"  uzun girişlər (≥ 40 simvol): {exact_match(big, long_, greedy):.3f}; qısa girişlər (< 30 simvol): {exact_match(big, short, greedy):.3f}")
for s, t in test[:3]:
    src, L, _ = encode_batch([(s, t)])
    print(f"  “{s}” → {greedy(model, src, L)[0]} (düzgün: {t})")
