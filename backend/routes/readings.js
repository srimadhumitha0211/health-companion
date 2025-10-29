
const router = require('express').Router();
const auth = require('../middleware/auth');
const BiometricReading = require('../models/BiometricReading');

router.post('/', auth, async (req,res)=>{
  try {
    const body = { ...req.body, user: req.userId };
    const r = await BiometricReading.create(body);
    res.json(r);
  } catch(e){ res.status(500).json({ msg: e.message }); }
});

router.get('/', auth, async (req,res)=>{
  try {
    const q = { user: req.userId };
    if(req.query.type) q.type = req.query.type;
    const items = await BiometricReading.find(q).sort({ timestamp: -1 }).limit(200);
    res.json(items);
  } catch(e){ res.status(500).json({ msg: e.message }); }
});

module.exports = router;
