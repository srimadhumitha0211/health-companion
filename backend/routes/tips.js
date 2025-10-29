
const router = require('express').Router();
const auth = require('../middleware/auth');

// Simulated AI wellness tips based on latest readings (demo)
const sampleTips = [
  "Drink a glass of water 💧",
  "Take a 10-minute walk 🚶‍♀️",
  "Avoid heavy meals before sleep 🍽️",
  "Try deep breathing for 5 minutes 🧘",
  "Aim for 7-8 hours of sleep 😴"
];

router.get('/', auth, async (req,res)=>{
  // simple randomness for demo
  const tips = [];
  for(let i=0;i<3;i++) tips.push(sampleTips[Math.floor(Math.random()*sampleTips.length)]);
  res.json({ tips });
});

module.exports = router;
