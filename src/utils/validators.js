// Validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateName = (name) => {
  return name && name.trim().length >= 2
}

export const validateRole = (role) => {
  const validRoles = ['Admin', 'Manager', 'User', 'Developer']
  return validRoles.includes(role)
}

export const validateUser = (user) => {
  const errors = {}
  
  if (!validateName(user.name)) {
    errors.name = 'Name must be at least 2 characters long'
  }
  
  if (!validateEmail(user.email)) {
    errors.email = 'Please enter a valid email address'
  }
  
  if (!validateRole(user.role)) {
    errors.role = 'Please select a valid role'
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
