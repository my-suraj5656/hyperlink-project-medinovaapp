const validatorRules = {
  signupValidation: {
    login_type: "in:N,F,G,T,A",
    social_id: "string",
    fullname: "required|string",
    email: "required|email",
    phone: "required|string|min:10|max:15",
    password: "required|string|min:6",
    role: "string|in:User,Doctor",
  },
  loginValidationNormal: {
    email: "required|email",
    password: "required|string|min:6",
  },

  loginValidationSocial: {
    login_type: "required|in:N,F,G,T,A",
    social_id: "required|string",
  },

  locationValidation: {
    zone: "string",
    area: "string",
  },
};

export default validatorRules;
