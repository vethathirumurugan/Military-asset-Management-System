exports.requireRole = (...allowed) => (req,res,next)=>{
  if(!req.user) return res.status(401).json({message:'Not authenticated'});
  if(allowed.includes(req.user.role)) return next();
  return res.status(403).json({message:'Forbidden: insufficient role'});
}

exports.requireBaseOrAdmin = () => (req,res,next)=>{
  if(req.user.role === 'admin') return next();
  const opBaseId = req.body.base || req.params.baseId || req.query.base;
  if(!opBaseId) return res.status(400).json({message:'Base not specified'});
  if(req.user.base && req.user.base._id.toString() === opBaseId.toString()) return next();
  return res.status(403).json({message:'Forbidden: base mismatch'});
}
