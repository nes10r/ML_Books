"""Dərin Q-öyrənmə (DQN): təcrübə buferi, hədəf şəbəkə və ε-acgöz kəşfiyyat ilə CartPole."""
import random
import statistics
from collections import deque

import torch
import torch.nn as nn
import torch.nn.functional as F

from cartpole_env import CartPole, run_episode

torch.manual_seed(0)
rng = random.Random(0)
env = CartPole(seed=0)
q_net = nn.Sequential(nn.Linear(4, 64), nn.ReLU(), nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 2))
target_net = nn.Sequential(nn.Linear(4, 64), nn.ReLU(), nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 2))
target_net.load_state_dict(q_net.state_dict())
opt = torch.optim.Adam(q_net.parameters(), lr=1e-3)
buffer = deque(maxlen=20000)                                          # təcrübə təkrarı (replay buffer)
GAMMA, BATCH, STEPS = 0.99, 64, 25000
obs, _ = env.reset()
ep_len, lengths = 0, []
for step in range(1, STEPS + 1):
    eps = max(0.05, 1 - step / 10000)                                 # ε 1-dən 0.05-ə xətti azalır
    action = rng.randrange(2) if rng.random() < eps else int(q_net(torch.tensor(obs)).argmax())
    nxt, r, term, trunc, _ = env.step(action)
    buffer.append((obs, action, r, nxt, float(term)))                 # kəsilmə (500 addım) terminal sayılmır
    obs, ep_len = nxt, ep_len + 1
    if term or trunc:
        lengths.append(ep_len)
        obs, _ = env.reset()
        ep_len = 0
    if len(buffer) >= 1000:
        s, a, rw, s2, done = zip(*rng.sample(buffer, BATCH))
        s, s2 = torch.tensor(s), torch.tensor(s2)
        a, rw, done = torch.tensor(a), torch.tensor(rw), torch.tensor(done)
        with torch.no_grad():
            target = rw + GAMMA * (1 - done) * target_net(s2).max(1).values    # hədəf şəbəkə ilə TD hədəfi
        q = q_net(s).gather(1, a[:, None]).squeeze(1)
        loss = F.smooth_l1_loss(q, target)                                     # Huber itkisi
        loss.backward()
        nn.utils.clip_grad_norm_(q_net.parameters(), 10)
        opt.step()
        opt.zero_grad()
    if step % 500 == 0:
        target_net.load_state_dict(q_net.state_dict())                         # hədəf şəbəkəni yeniləmək
    if step in (5000, 10000, 15000, 20000, 25000):
        recent = lengths[-10:] if lengths else [0]
        print(f"addım {step:5d} (ε = {eps:.2f}, {len(lengths)} epizod): son 10 epizodun orta uzunluğu = {statistics.mean(recent):6.1f}")

greedy = lambda o: int(q_net(torch.tensor(o)).argmax())
scores = [run_episode(CartPole(), greedy, seed=2000 + s) for s in range(50)]
print(f"\nÖyrədilmiş Q-şəbəkə (acgöz, 50 yeni epizod): orta = {statistics.mean(scores):.1f}, min = {min(scores):.0f}")
with torch.no_grad():
    print(f"Başlanğıc vəziyyətin Q-qiymətləri ≈ {[round(v, 1) for v in q_net(torch.zeros(4)).tolist()]} "
          f"(nəzəri maksimum ≈ 1 / (1 − γ) = {1 / (1 - GAMMA):.0f})")
