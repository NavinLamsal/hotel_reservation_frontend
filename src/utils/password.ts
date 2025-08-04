export const isPasswordStrong = (value: string) => {
    const hasMinimumLength = value.length >= 8
    const hasUppercase = /[A-Z]/.test(value)
    const hasLowercase = /[a-z]/.test(value)
    const hasDigit = /\d/.test(value)
    const hasSpecialCharacter = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/.test(value)
  
    return (
      hasMinimumLength &&
      hasUppercase &&
      hasLowercase &&
      hasDigit &&
      hasSpecialCharacter
    )
  }
  
  export const includesUppercase = (value: string) => /[A-Z]/.test(value)
  export const includesLowercase = (value: string) => /[a-z]/.test(value)
  export const includesDigit = (value: string) => /\d/.test(value)
  export const includesSpecialCharacter = (value: string) =>
    /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/.test(value)
  