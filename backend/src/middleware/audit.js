// Optional request-level logging middleware (route handlers also write AuditLog)
const AuditLog = require('../models/AuditLog');

module.exports = async function audit(req,res,next){
  // Example: log read operations or keep lightweight
  next();
}
