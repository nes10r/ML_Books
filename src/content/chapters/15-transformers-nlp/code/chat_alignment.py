"""Çatbot texnikaları: söhbət şablonu, SFT-də itki maskası, DPO itkisi və sadə axtarışla gücləndirilmiş generasiya (RAG)."""
import re

import numpy as np
import torch
import torch.nn.functional as F
from sklearn.feature_extraction.text import TfidfVectorizer

from corpus import load_corpus


def chat_template(messages):
    """Sadə söhbət şablonu: hər mesaj rol tokenləri ilə əhatə olunur, sonda assistentin növbəsi açılır."""
    out = "".join(f"<|{m['role']}|>\n{m['content']}<|end|>\n" for m in messages)
    return out + "<|assistant|>\n"


msgs = [{"role": "system", "content": "Sən maşın öyrənməsi üzrə köməkçisən."},
        {"role": "user", "content": "Overfitting nədir?"}]
print("Söhbət şablonu:\n" + chat_template(msgs))

# SFT: itki yalnız assistentin cavab tokenləri üzrə hesablanır (sorğu tokenləri -100 ilə maskalanır)
prompt_tokens, answer_tokens = 12, 5
labels = torch.tensor([-100] * prompt_tokens + list(range(100, 100 + answer_tokens)))
print(f"SFT etiketləri: {prompt_tokens} sorğu tokeni maskalanır, {int((labels != -100).sum())} cavab tokeni öyrədilir")

# DPO: “siyasət” = 4 cavab üzərində paylanma (kiçik model kimi), istinad modeli = başlanğıc siyasət
torch.manual_seed(0)
logits = torch.zeros(3, 4, requires_grad=True)          # 3 sorğu × 4 mümkün cavab
ref_logp = F.log_softmax(torch.zeros(3, 4), -1)
chosen = torch.tensor([0, 2, 1])                          # insanların üstün tutduğu cavab
rejected = torch.tensor([3, 0, 2])                        # rədd etdiyi cavab
beta = 0.5
opt = torch.optim.SGD([logits], lr=1.0)
for step in range(101):
    logp = F.log_softmax(logits, -1)
    rows = torch.arange(3)
    margin = beta * ((logp[rows, chosen] - ref_logp[rows, chosen]) - (logp[rows, rejected] - ref_logp[rows, rejected]))
    loss = -F.logsigmoid(margin).mean()                   # DPO itkisi
    if step in (0, 20, 100):
        p = logp.exp().detach()
        kl = (p * (logp.detach() - ref_logp)).sum(-1).mean()
        print(f"DPO addım {step:3d}: itki = {loss.item():.3f}, P(üstün) = {p[rows, chosen].mean():.3f}, "
              f"P(rədd) = {p[rows, rejected].mean():.3f}, istinaddan KL = {kl:.3f}")
    loss.backward()
    opt.step()
    opt.zero_grad()

# RAG: sualın cavabını dərslərdən tapıb kontekstə əlavə etmək (TF-IDF axtarışı)
paragraphs = [p.strip() for p in load_corpus().split("\n") if len(p.split()) >= 25]
queries = ["təlim dəstini əzbərləyən model yeni məlumatda pis işləyir", "klasterlərin sayını seçmək üçün silhouette balından istifadə",
           "təsadüfi meşə ağacları necə müxtəlif edir"]
for name, vec in [("söz TF-IDF", TfidfVectorizer(token_pattern=r"[a-zəğıöüşç0-9]+", sublinear_tf=True)),
                  ("simvol 3–5-qram TF-IDF", TfidfVectorizer(analyzer="char_wb", ngram_range=(3, 5), sublinear_tf=True))]:
    P = vec.fit_transform(paragraphs)
    print(f"\n— {name}:")
    for q in queries:
        sims = (P @ vec.transform([q]).T).toarray().ravel()
        i = int(np.argmax(sims))
        print(f"  “{q}” → [{sims[i]:.2f}] {paragraphs[i][:100]}…")
print(f"\n{len(paragraphs)} abzas indeksləndi; ən uyğun abzaslar dil modelinin sorğusuna “kontekst” kimi əlavə olunur.")
