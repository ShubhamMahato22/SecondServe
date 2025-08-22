// JWT Configuration
const jwtConfig = {
  // JWT Secret for signing tokens
  secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
  
  // JWT Refresh Secret for refresh tokens
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'your-super-secret-refresh-key-change-in-production',
  
  // Access token expiration time
  expiresIn: process.env.JWT_EXPIRE || '15m',
  
  // Refresh token expiration time
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRE || '7d',
  
  // Algorithm for signing tokens
  algorithm: 'HS256',
  
  // Issuer of the token
  issuer: 'SecondServe',
  
  // Audience of the token
  audience: 'SecondServe-Users',
  
  // Token type
  tokenType: 'Bearer',
  
  // Cookie settings for JWT storage (if using cookies)
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
  }
};

// JWT Token generation options
const getTokenOptions = (type = 'access') => {
  const baseOptions = {
    algorithm: jwtConfig.algorithm,
    issuer: jwtConfig.issuer,
    audience: jwtConfig.audience
  };
  
  if (type === 'access') {
    return {
      ...baseOptions,
      expiresIn: jwtConfig.expiresIn
    };
  }
  
  if (type === 'refresh') {
    return {
      ...baseOptions,
      expiresIn: jwtConfig.refreshExpiresIn
    };
  }
  
  return baseOptions;
};

// JWT Verification options
const getVerificationOptions = (type = 'access') => {
  const baseOptions = {
    algorithms: [jwtConfig.algorithm],
    issuer: jwtConfig.issuer,
    audience: jwtConfig.audience
  };
  
  if (type === 'access') {
    return baseOptions;
  }
  
  if (type === 'refresh') {
    return {
      ...baseOptions,
      secret: jwtConfig.refreshSecret
    };
  }
  
  return baseOptions;
};

module.exports = {
  jwtConfig,
  getTokenOptions,
  getVerificationOptions
};
