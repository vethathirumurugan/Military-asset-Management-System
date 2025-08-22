const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports.authenticateJWT = async function(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Missing token'});
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).populate('base');
    if(!user) return res.status(401).json({message:'User not found'});
    req.user = user;
    next();
  }catch(err){ res.status(401).json({message:'Invalid token'}); }
}
