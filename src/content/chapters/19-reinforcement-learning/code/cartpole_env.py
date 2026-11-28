"""Kiçik CartPole mühiti — Gymnasium-a bənzər interfeys (reset/step), Gymnasium tələb etmir.

Fizika klassik araba–çubuq tənlikləridir (Barto, Sutton, Anderson, 1983), Gymnasium-un CartPole-v1 mühitindəki
parametrlərlə: çubuq 12°-dən çox əyiləndə və ya araba mərkəzdən 2.4 m uzaqlaşanda epizod bitir, maksimum 500 addım,
hər addım üçün mükafat +1. Real layihələrdə `pip install gymnasium` və `gymnasium.make("CartPole-v1")` istifadə edin.
"""
import math
import random


class CartPole:
    gravity, masscart, masspole, length, force_mag, tau = 9.8, 1.0, 0.1, 0.5, 10.0, 0.02
    theta_limit, x_limit, max_steps = 12 * 2 * math.pi / 360, 2.4, 500

    def __init__(self, seed=None):
        self.rng = random.Random(seed)
        self.state, self.steps = None, 0

    def reset(self, seed=None):
        if seed is not None:
            self.rng.seed(seed)
        self.state = [self.rng.uniform(-0.05, 0.05) for _ in range(4)]       # x, ẋ, θ, θ̇
        self.steps = 0
        return list(self.state), {}

    def step(self, action):
        x, x_dot, th, th_dot = self.state
        force = self.force_mag if action == 1 else -self.force_mag
        total = self.masscart + self.masspole
        pml = self.masspole * self.length
        cos, sin = math.cos(th), math.sin(th)
        temp = (force + pml * th_dot ** 2 * sin) / total
        th_acc = (self.gravity * sin - cos * temp) / (self.length * (4 / 3 - self.masspole * cos ** 2 / total))
        x_acc = temp - pml * th_acc * cos / total
        x, x_dot = x + self.tau * x_dot, x_dot + self.tau * x_acc                 # Eyler inteqrasiyası
        th, th_dot = th + self.tau * th_dot, th_dot + self.tau * th_acc
        self.state = [x, x_dot, th, th_dot]
        self.steps += 1
        terminated = abs(x) > self.x_limit or abs(th) > self.theta_limit
        truncated = self.steps >= self.max_steps
        return list(self.state), 1.0, terminated, truncated, {}


def run_episode(env, policy, seed=None):
    obs, _ = env.reset(seed=seed)
    total, done = 0.0, False
    while not done:
        obs, r, term, trunc, _ = env.step(policy(obs))
        total += r
        done = term or trunc
    return total
