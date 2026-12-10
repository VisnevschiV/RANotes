# Randomized Algorithms — Interactive Exam Guide (UZH)

An interactive web study guide covering the complete lecture notes for **Randomized Algorithms (Fall Semester 2026, University of Zurich — PD Dr. Alexander Souza)**.

## Features
- **Sorted Syllabus Coverage (Chapters 1–5 + Appendix A):** Complete explanations, theorems, KaTeX-rendered formulas, worked examples, and exam traps.
- **Plain-English Algorithm Index:** All 11 course algorithms explained intuitively in plain language alongside formal steps and guarantees.
- **18 Interactive Visualizations & Simulations:**
  - Ch 1: Simple-Max-Cut Coin-Flip Graph Simulator, Las Vegas vs. Monte Carlo Probability Amplification Lab
  - Ch 2: Balls Into Bins Live Drop Visualizer, Coupon Collector Sticker Album, Randomized vs. Deterministic Quicksort + Comparison Probability Heatmap
  - Ch 3: Probability Bounds Showdown (Markov vs. Chebyshev vs. Chernoff vs. Azuma-Hoeffding), Sampling with Replacement Sum Estimator
  - Ch 4: Randomized Rounding Set Cover Visualizer, MAX-SAT 3/4-Approximation Synergy Lab, Method of Conditional Expectation Derandomization Tree, Knapsack Cover & Plant Location (`RoundKC` / `RoundPL`) Simulator
  - Ch 5: Markov Chain Studio (state graph + $p(t) = p(0)P^t$ + class structure), Gambler's Ruin Trajectories, 1D/2D/3D Random Walks (Pólya's Theorem), Visual Coupling Proof of Convergence, Random Walk 3-SAT (Schöning's Algorithm), Finite Queueing System, and Interactive 8×8 Random Chessboard Knight
  - Appendix A: Interactive Probability Distributions Explorer (Bernoulli, Binomial, Geometric, Discrete Uniform)
- **Exam Prep Hub:** Searchable Formula Cheat Sheet, 18-question Interactive Practice Exam Quiz, Dark/Light mode, and local mastery progress tracker.

## Deploying on GitHub Pages (GitHub Actions)
This repository already includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Push this repository to GitHub (branch `main`).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the live site!

## Local Development
```bash
npm install
npm run dev
```
