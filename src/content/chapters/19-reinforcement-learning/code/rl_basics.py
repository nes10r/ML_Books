"""Gücləndirməli öyrənmənin əsasları: mühit, siyasət, epizod, mükafatların endirimi və normallaşdırılması."""
import random
import statistics

from cartpole_env import CartPole, run_episode

env = CartPole()
obs, _ = env.reset(seed=0)
print("Müşahidə (x, ẋ, θ, θ̇):", [round(v, 4) for v in obs], "| hərəkətlər: 0 = sola, 1 = sağa itələ")

rng = random.Random(0)
policies = {
    "təsadüfi": lambda o: rng.randint(0, 1),
    "θ-ya görə (çubuq hansı tərəfə əyilibsə, ora)": lambda o: 1 if o[2] > 0 else 0,
    "θ + θ̇-yə görə (əyilmə + sürət)": lambda o: 1 if o[2] + 0.5 * o[3] > 0 else 0,
}
for name, pol in policies.items():
    scores = [run_episode(env, pol, seed=s) for s in range(100)]
    print(f"Siyasət “{name}”: 100 epizodda orta mükafat = {statistics.mean(scores):6.1f}, "
          f"min = {min(scores):.0f}, maks = {max(scores):.0f}")


def discounted(rewards, gamma):
    out, g = [], 0.0
    for r in reversed(rewards):                     # sondan əvvələ: G_t = r_t + γ G_{t+1}
        g = r + gamma * g
        out.append(g)
    return out[::-1]


rewards = [10, 0, -50]
print("\nMükafatlar", rewards, "→ endirimli qaytarımlar:")
for gamma in (0.0, 0.8, 0.95):
    print(f"  γ = {gamma}: {[round(v, 1) for v in discounted(rewards, gamma)]}")
print(f"γ = 0.95 ilə uzaq mükafatın “yarı ömrü” ≈ {round(0.693 / 0.05)} addım; γ = 0.99 ilə ≈ {round(0.693 / 0.01)} addım")

all_returns = [discounted([10, 0, -50], 0.8), discounted([10, 20], 0.8)]
flat = [g for ep in all_returns for g in ep]
mu, sd = statistics.mean(flat), statistics.pstdev(flat)
print("İki epizodun qaytarımları normallaşdırıldıqdan sonra:", [[round((g - mu) / sd, 2) for g in ep] for ep in all_returns])
