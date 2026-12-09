
const { body } = require('express-validator');

const STUDENT_FIELDS = [
  'name',
  'rollNumber',
  'email',
  'phone',
  'course',
  'subjects',
  'isActive',
];

const studentRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Student name is required'),

  body('rollNumber')
    .trim()
    .notEmpty()
    .withMessage('Roll number is required'),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),

  body('phone')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('Phone must be a string'),

  body('course')
    .trim()
    .notEmpty()
    .withMessage('Course is required'),
];

module.exports = {
  STUDENT_FIELDS,
  studentRules,
};
