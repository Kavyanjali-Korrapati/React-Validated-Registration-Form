export function validateField(name, value) {
  const trimmed = (value || "").trim();

  switch (name) {
    case "firstName":
      if (!trimmed) return "First name is required";
      if (trimmed.length < 2) return "First name must be at least 2 characters";
      if (!/^[a-zA-Z\s-]+$/.test(trimmed)) return "First name can only contain letters, spaces, and hyphens";
      return undefined;

    case "lastName":
      if (!trimmed) return "Last name is required";
      if (trimmed.length < 2) return "Last name must be at least 2 characters";
      if (!/^[a-zA-Z\s-]+$/.test(trimmed)) return "Last name can only contain letters, spaces, and hyphens";
      return undefined;

    case "username":
      if (!trimmed) return "Username is required";
      if (trimmed.length < 3) return "Username must be at least 3 characters";
      if (!/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
        return "Username can only contain alphanumeric characters, underscores, and hyphens";
      }
      return undefined;

    case "email":
      if (!trimmed) return "Email is required";
      // Standard RFC 5322 email regex
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(trimmed)) return "Please enter a valid email address";
      return undefined;

    case "password":
      if (!value) return "Password is required";
      if (value.length < 8) return "Password must be at least 8 characters";
      if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter";
      if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter";
      if (!/[0-9]/.test(value)) return "Password must contain at least one digit";
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
        return "Password must contain at least one special character (e.g., !@#$%^&*)";
      }
      return undefined;

    case "countryCode":
      if (!trimmed) return "Country code is required";
      return undefined;

    case "phoneNo":
      if (!trimmed) return "Phone number is required";
      // Clean digits only
      const cleanPhone = trimmed.replace(/[\s-()]/g, "");
      if (!/^\d{7,15}$/.test(cleanPhone)) {
        return "Phone number must be between 7 and 15 digits";
      }
      return undefined;

    case "country":
      if (!trimmed) return "Country is required";
      return undefined;

    case "city":
      if (!trimmed) return "City is required";
      if (trimmed.length < 2) return "City must be at least 2 characters";
      return undefined;

    case "pan":
      if (!trimmed) return "PAN is required";
      // PAN format: 5 letters, 4 digits, 1 letter
      const cleanPan = trimmed.toUpperCase().replace(/\s/g, "");
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(cleanPan)) {
        return "Invalid PAN format. Must be 5 letters, 4 digits, and 1 letter (e.g. ABCDE1234F)";
      }
      return undefined;

    case "aadhaar":
      if (!trimmed) return "Aadhaar number is required";
      // Aadhaar format: 12 digits (ignore spaces)
      const cleanAadhaar = trimmed.replace(/\s/g, "");
      if (!/^\d{12}$/.test(cleanAadhaar)) {
        return "Aadhaar must be exactly 12 digits";
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateForm(data) {
  const errors = {};
  Object.keys(data).forEach((key) => {
    const error = validateField(key, data[key]);
    if (error) {
      errors[key] = error;
    }
  });
  return errors;
}
