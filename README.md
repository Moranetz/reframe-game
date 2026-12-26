# Reframe

A browser game for practising sales objections. A buyer objects, you choose one of three answers, and then you see which tactic you used and why it worked or didn't.

Open `index.html` to play. It is one file with nothing to install.

## How a round works

Each buyer starts with some resistance. A strong answer lowers it, a weak one barely moves it, and a bad one raises it. Get it to zero and the deal closes. There are four buyers and twelve objections.

The bad answers are the tempting ones, such as cutting the price or inventing a deadline. The tactic's name stays hidden until you choose, so the label can't give the answer away.

The strong and weak answers are my judgment. They haven't been tested on real sales calls.

## If you change the answers

```bash
node check.js index.html
```

This fails if the best answer is the longest, middle or shortest one in more than half the rounds. In the current set it is the longest 4 times, the middle one 5 times and the shortest 3 times.
