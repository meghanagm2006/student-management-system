
const { validationResult } = require('express-validator');

const validate = (rules = []) => async (req, res, next) => {
  if (!Array.isArray(rules)) {
    return res.status(500).json({
      success: false,
      message: 'Validation rules must be an array',
    });
  }

  await Promise.all(rules.map(rule => rule.run(req)));

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};

module.exports = validate;
