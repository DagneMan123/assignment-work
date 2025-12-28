const { validationResult } = require('express-validator');

exports.validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  };
};

exports.registerValidation = [
  require('express-validator').check('email').isEmail().normalizeEmail(),
  require('express-validator').check('password').isLength({ min: 6 }),
  require('express-validator').check('username').isLength({ min: 3 }),
  require('express-validator').check('firstName').notEmpty(),
  require('express-validator').check('lastName').notEmpty()
];

exports.loginValidation = [
  require('express-validator').check('email').isEmail().normalizeEmail(),
  require('express-validator').check('password').notEmpty()
];