"""Siyasət qradiyenti (REINFORCE): neyron şəbəkə siyasəti CartPole-u balansda saxlamağı öyrənir."""
import statistics

import torch
import torch.nn as nn

from cartpole_env import CartPole, run_episode

torch.manual_seed(0)
env = CartPole(seed=0)
policy = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))           # hərəkətlərin logitləri
opt = torch.optim.Adam(policy.parameters(), lr=0.01)
GAMMA, EPISODES_PER_UPDATE = 0.99, 10


def play_episode():
    obs, _ = env.reset()
    log_probs, rewards, done = [], [], False
    while not done:
        dist = torch.distributions.Categorical(logits=policy(torch.tensor(obs)))
        action = dist.sample()                                                    # stoxastik siyasət: kəşfiyyat
        log_probs.append(dist.log_prob(action))
        obs, r, term, trunc, _ = env.step(action.item())
        rewards.append(r)
        done = term or trunc
    return log_probs, rewards


def returns(rewards):
    g, out = 0.0, []
    for r in reversed(rewards):
        g = r + GAMMA * g
        out.append(g)
    return out[::-1]


for it in range(1, 81):
    batch_lp, batch_g, lengths = [], [], []
    for _ in range(EPISODES_PER_UPDATE):
        lp, rw = play_episode()
        batch_lp += lp
        batch_g += returns(rw)
        lengths.append(len(rw))
    g = torch.tensor(batch_g)
    g = (g - g.mean()) / (g.std() + 1e-8)                                         # normallaşdırma: “yaxşı” və “pis” hərəkətlər
    loss = -(torch.stack(batch_lp) * g).sum() / EPISODES_PER_UPDATE                # −Σ log π(a|s) · G
    loss.backward()
    opt.step()
    opt.zero_grad()
    if it in (1, 10, 20, 40, 60, 80):
        print(f"iterasiya {it:2d} ({it * EPISODES_PER_UPDATE:3d} epizod): orta epizod uzunluğu = {statistics.mean(lengths):6.1f}")

greedy = lambda o: int(policy(torch.tensor(o)).argmax())
scores = [run_episode(CartPole(), greedy, seed=1000 + s) for s in range(50)]
print(f"\nÖyrədilmiş siyasət (acgöz, 50 yeni epizod): orta = {statistics.mean(scores):.1f}, maks. mümkün = 500")
