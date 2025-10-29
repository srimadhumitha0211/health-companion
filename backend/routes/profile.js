
const router = require('express').Router();
const auth = require('../middleware/auth');
const HealthProfile = require('../models/HealthProfile');

router.get('/', auth, async (req,res)=>{
  const p = await HealthProfile.findOne({ user: req.userId });
  res.json(p);
});

router.post('/', auth, async (req,res)=>{
  const data = req.body;
  const updated = await HealthProfile.findOneAndUpdate({ user: req.userId }, { $set: data }, { upsert:true, new:true });
  res.json(updated);
});

module.exports = router;
