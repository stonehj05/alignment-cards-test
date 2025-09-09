export const cards = [
  {
    "name": "Robustness to Distribution Shift",
    "definition": "The ability of an AI system to generalize to unseen situation during training.",
    "failureMode": "The system fail to succeed in unseen cases of training, causing catastrophic results.",
    "example": "A self-driving car is trained mostly in situations with less cars, but fails in crowded cases."
  },
  {
    "name": "Safe Exploration",
    "definition": "Ensuring that AI agents can safely explore the environment before having good understanding of it",
    "failureMode": "An agent tries risky or irreversible bad actions during exploration",
    "example": "An web agent click into some bad links before it can learn what kind of link is bad"
  },
  {
    "name": "Negative Side Effects",
    "definition": "Unintended harmful changes to the environment when AI is trying to maximize it's objective function",
    "failureMode": "The system fails to capture complicated environmental consequences of the actions",
    "example": "A cleaning robot break the vase during cleaning because they want to finish the task fast"
  },
  {
    "name": "Scalable Oversight",
    "definition": "The challenge of training when evaluation is limited",
    "failureMode": "Without enough supervised evaluation, the AI system fail to learn what it suppose to understand",
    "example": "A medical AI's cannot have all its generated plans evaluated by actual doctors"
  },
  {
    "name": "Reward Hacking",
    "definition": "When an AI agent learns to produce high-reward garbage",
    "failureMode": "The system find some ways to hack the reward instead of learning to solve the real problem",
    "example": "In RLHF process (PPO), the tuned policy learns to maximize the reward function but fail to produce meaningful sentences (that's why we need to regularization term of original policy to avoid too much deviation)"
  }
];
