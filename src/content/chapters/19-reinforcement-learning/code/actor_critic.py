"""Üstünlük aktyor–tənqidçi (A2C): siyasət (aktyor) və dəyər funksiyası (tənqidçi) birlikdə öyrənir."""
import statistics

import torch
import torch.nn as nn
import torch.nn.functional as F

from cartpole_env import CartPole, run_episode

torch.manual_seed(0)
env = CartPole(seed=0)


class ActorCritic(nn.Module):
    def __init__(self):
        super().__init__()
        self.body = nn.Sequential(nn.Linear(4, 64), nn.Tanh())
        self.actor = nn.Linear(64, 2)                                    # π(a|s)-in logitləri
        self.critic = nn.Linear(64, 1)                                   # V(s)

    def forward(self, x):
        h = self.body(x)
        return self.actor(h), self.critic(h).squeeze(-1)


model = ActorCritic()
opt = torch.optim.Adam(model.parameters(), lr=3e-3)
GAMMA, N_STEPS = 0.99, 32
obs, _ = env.reset()
ep_len, lengths = 0, []
for update in range(1, 1201):
    logps, values, rewards, dones, entropies = [], [], [], [], []
    for _ in range(N_STEPS):                                             # n addımlıq təcrübə toplayırıq
        logits, v = model(torch.tensor(obs))
        dist = torch.distributions.Categorical(logits=logits)
        a = dist.sample()
        obs, r, term, trunc, _ = env.step(a.item())
        logps.append(dist.log_prob(a))
        values.append(v)
        entropies.append(dist.entropy())
        rewards.append(r)
        dones.append(term)
        ep_len += 1
        if term or trunc:
            lengths.append(ep_len)
            obs, _ = env.reset()
            ep_len = 0
    with torch.no_grad():
        g = 0.0 if dones[-1] else model(torch.tensor(obs))[1].item()     # sonuncu vəziyyətin dəyəri ilə “açılış”
    returns = []
    for r, d in zip(reversed(rewards), reversed(dones)):
        g = r + GAMMA * g * (1 - d)
        returns.append(g)
    returns = torch.tensor(returns[::-1])
    values = torch.stack(values)
    advantage = returns - values                                         # üstünlük: gözləniləndən nə qədər yaxşı?
    actor_loss = -(torch.stack(logps) * advantage.detach()).mean()
    critic_loss = F.mse_loss(values, returns)
    entropy = torch.stack(entropies).mean()
    loss = actor_loss + 0.5 * critic_loss - 0.01 * entropy               # entropiya bonusu kəşfiyyatı qoruyur
    loss.backward()
    nn.utils.clip_grad_norm_(model.parameters(), 0.5)
    opt.step()
    opt.zero_grad()
    if update in (100, 300, 600, 900, 1200):
        recent = lengths[-10:] if lengths else [0]
        print(f"yeniləmə {update:4d} ({update * N_STEPS:5d} addım, {len(lengths)} epizod): son 10 epizodun orta uzunluğu = {statistics.mean(recent):6.1f}")

greedy = lambda o: int(model(torch.tensor(o))[0].argmax())
scores = [run_episode(CartPole(), greedy, seed=3000 + s) for s in range(50)]
print(f"\nÖyrədilmiş aktyor (acgöz, 50 yeni epizod): orta = {statistics.mean(scores):.1f}")
with torch.no_grad():
    print(f"Tənqidçinin başlanğıc vəziyyət üçün qiyməti V(s₀) ≈ {model(torch.zeros(4))[1].item():.1f}")
