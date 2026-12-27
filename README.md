# Reframe

A wrong answer only teaches you something if you were tempted by it.

A buyer says you're the most expensive option. One reply offers to come down, and it sounds kind: "there's room to move on it, so tell me where it needs to land." In the game that makes the buyer harder to win. A reply that would never cross your mind couldn't show you anything about yourself.

There are four buyers and twelve objections, with three replies each. You see the tactic's name only after you've chosen, so the label can't give it away. Length can be a clue as well, because the best answer in a quiz is often the longest. A small check fails if the best reply is the longest, middle or shortest one in more than half the rounds.

That guards against people beating the quiz without learning. It doesn't tell us whether the answers are right. I chose them, and they haven't been tried on real calls.

Open `index.html` to play. It is one file with nothing to install.

## How a round works

Each buyer starts with some resistance. A strong answer lowers it, a weak one barely moves it, and a bad one raises it. Get it to zero and the deal closes. There are four buyers and twelve objections.

## If you change the answers

```bash
node check.js index.html
```

This fails if the best answer is the longest, middle or shortest one in more than half the rounds. In the current set it is the longest 4 times, the middle one 5 times and the shortest 3 times.
