
const { body, param, query } = require('express-validator');

const STUDENT_FIELDS = [
  'name',
  'rollNumber',
  'email',
  'phone',
  'course',
  'subjects',
  'isActive',
];

const idParam = [
  param('id').isMongoId().withMessage('Valid student ID is required'),
];

const createRules = [
  body('name').trim().notEmpty().withMessage('Student name is required'),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('course').trim().notEmpty().withMessage('Course is required'),
];

const replaceRules = [
  body('name').trim().notEmpty().withMessage('Student name is required'),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('course').trim().notEmpty().withMessage('Course is required'),
];

const patchRules = [
  body('name').optional().trim().notEmpty(),
  body('rollNumber').optional().trim().notEmpty(),
  body('email').optional().trim().isEmail().normalizeEmail(),
  body('phone').optional(),
  body('course').optional().trim().notEmpty(),
  body('subjects').optional().isArray(),
  body('isActive').optional().isBoolean(),
];

const listQueryRules = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
];

module.exports = {
  STUDENT_FIELDS,
  idParam,
  createRules,
  replaceRules,
  patchRules,
  listQueryRules,
};
