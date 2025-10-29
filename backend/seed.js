
/*
 Simple seed to create a demo user (email: demo@demo.com, password: demo123)
 Run: npm run seed
*/
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();
const User = require('./models/User');
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/health-companion';
mongoose.connect(MONGO).then(async ()=>{
  const exists = await User.findOne({ email: 'demo@demo.com' });
  if(exists){ console.log('Demo user exists'); process.exit(0); }
  const hash = await bcrypt.hash('demo123', 10);
  await User.create({ name: 'Demo User', email: 'demo@demo.com', passwordHash: hash });
  console.log('Demo user created: demo@demo.com / demo123');
  process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });
