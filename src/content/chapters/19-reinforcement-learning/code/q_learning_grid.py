"""Markov qərar prosesi: buzlu göl tipli şəbəkə dünyasında dəyər iterasiyası, Q-öyrənmə və kəşfiyyatın təsiri."""
import random

import numpy as np

# 4×4 şəbəkə: S — başlanğıc, F — buz, H — çuxur (epizod bitir, 0), G — hədəf (+1). Hərəkət 80% istənilən istiqamətdə,
# 20% ehtimalla perpendikulyar istiqamətə sürüşür (stoxastik keçidlər).
GRID = ["SFFF",
        "FHFH",
        "FFFH",
        "HFFG"]
N, A = 16, 4                                                       # hərəkətlər: 0 ←, 1 ↓, 2 →, 3 ↑
MOVES = [(0, -1), (1, 0), (0, 1), (-1, 0)]
ARROWS = "←↓→↑"
terminal = {i for i, c in enumerate("".join(GRID)) if c in "HG"}


def move(s, a):
    r, c = divmod(s, 4)
    dr, dc = MOVES[a]
    r, c = min(3, max(0, r + dr)), min(3, max(0, c + dc))
    return r * 4 + c


def transitions(s, a):
    """[(ehtimal, növbəti vəziyyət, mükafat)]"""
    out = []
    for prob, act in ((0.8, a), (0.1, (a + 1) % 4), (0.1, (a + 3) % 4)):
        s2 = move(s, act)
        out.append((prob, s2, 1.0 if "".join(GRID)[s2] == "G" else 0.0))
    return out


GAMMA = 0.95
# 1) Dəyər iterasiyası: Bellman optimallıq tənliyini təkrar tətbiq edirik (model məlumdur)
Q = np.zeros((N, A))
for it in range(1, 1000):
    Q_new = np.zeros_like(Q)
    for s in range(N):
        if s in terminal:
            continue
        for a in range(A):
            Q_new[s, a] = sum(p * (r + GAMMA * (0 if s2 in terminal else Q[s2].max())) for p, s2, r in transitions(s, a))
    if np.abs(Q_new - Q).max() < 1e-10:
        break
    Q = Q_new
print(f"Dəyər iterasiyası {it} iterasiyada yığıldı. Başlanğıcın optimal dəyəri V*(S) = {Q[0].max():.3f}")


def show_policy(Q):
    rows = []
    for r in range(4):
        row = ""
        for c in range(4):
            s = r * 4 + c
            row += GRID[r][c] if s in terminal else ARROWS[Q[s].argmax()]
        rows.append(row)
    return rows


opt_policy = show_policy(Q)
print("Optimal siyasət:", " | ".join(opt_policy))

# 2) Q-öyrənmə: model məlum deyil, agent yalnız təcrübədən öyrənir
def q_learning(episodes, epsilon, alpha=0.1, seed=0):
    rng = random.Random(seed)
    Qh = np.zeros((N, A))
    successes = 0
    for ep in range(episodes):
        s = 0
        for _ in range(100):
            a = rng.randrange(A) if rng.random() < epsilon else int(Qh[s].argmax())      # ε-acgöz kəşfiyyat
            u, acc = rng.random(), 0.0
            for p, s2, r in transitions(s, a):
                acc += p
                if u <= acc:
                    break
            target = r + (0 if s2 in terminal else GAMMA * Qh[s2].max())                  # TD hədəfi
            Qh[s, a] += alpha * (target - Qh[s, a])                                       # Q-öyrənmə yeniləməsi
            s = s2
            if s in terminal:
                successes += r > 0
                break
    return Qh, successes / episodes


def evaluate(Qh, episodes=4000, seed=1):
    """Hədəfə çatma payı və orta endirimli qaytarım (γ^addım, hədəfə çatdıqda)."""
    rng = random.Random(seed)
    wins, ret = 0, 0.0
    for _ in range(episodes):
        s = 0
        for t in range(100):
            u, acc = rng.random(), 0.0
            for p, s2, r in transitions(s, int(Qh[s].argmax())):
                acc += p
                if u <= acc:
                    break
            s = s2
            if s in terminal:
                wins += r > 0
                ret += r * GAMMA ** t
                break
    return wins / episodes, ret / episodes


w, g = evaluate(Q)
print(f"\nOptimal siyasət (4000 epizod): hədəfə çatır {w:.1%}, orta endirimli qaytarım = {g:.3f}")
for eps in (0.0, 0.1, 0.5):
    Qh, train_succ = q_learning(20000, eps)
    same = sum(show_policy(Qh)[r][c] == opt_policy[r][c] for r in range(4) for c in range(4))
    w, g = evaluate(Qh)
    print(f"Q-öyrənmə, ε = {eps}: təlimdə uğur {train_succ:.1%}, acgöz siyasət: hədəfə çatır {w:.1%}, qaytarım {g:.3f}, "
          f"optimal siyasətlə eyni hərəkət: {same}/16 xana, |Q − Q*| maks = {np.abs(Qh - Q).max():.3f}")
