"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNumber = exports.validateNotEmpty = void 0;
const validateNotEmpty = (value, fieldName) => {
    if (!value || value.trim() === '') {
        throw new Error(`${fieldName} cannot be empty.`);
    }
};
exports.validateNotEmpty = validateNotEmpty;
const validateNumber = (value, fieldName) => {
    const num = parseFloat(value);
    if (isNaN(num)) {
        throw new Error(`${fieldName} must be a valid number.`);
    }
    return num;
};
exports.validateNumber = validateNumber;
