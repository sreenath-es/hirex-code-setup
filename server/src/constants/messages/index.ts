export const commonMessages = {
  ACCESS_DENIED: 'Access denied',
  SERVER_ERROR: 'Internal server error',
  BAD_REQUEST: 'Bad request',
  RESOURCE_NOT_FOUND: 'Resource not found',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded',
  ACCESS_GRANTED: 'Access granted',
};

export const userMessages = {
  USER_NOT_FOUND: 'User not found',
  USER_CREATED: 'User created successfully',
  USER_UPDATED: 'User updated successfully',
  USER_DELETED: 'User deleted successfully',
  INVALID_CREDENTIALS: 'Invalid email or password',
  // eslint-disable-next-line sonarjs/no-hardcoded-passwords
  PASSWORD_RESET_SUCCESS: 'Password reset successfully',
  EMAIL_ALREADY_EXISTS: 'Email already exists',
  USER_NOT_AUTHENTICATED: 'User not authenticated',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden access',
  ID_NOT_AVAILABLE: 'User ID not available',
};

export const jobRequisitionMessages = {
  DELIVERY_UNIT_CODE_REQUIRED: 'Delivery unit code is required',
  ERROR_GENERATING_JR_NUMBER: 'Error generating JR number',
  ERROR_SAVING_FORM_STEP: 'Failed to save form step data',
  ERROR_CONSOLIDATING_FORM_DATA: 'Failed to consolidate form data',
  DATA_CONSOLIDATED: 'Data consolidated successfully',
  ERROR_FETCHING_JR: 'Error fetching job requisition',
  JR_NOT_FOUND: 'Job requisition not found',
  JR_SUBMITTED: 'Job requisition submitted successfully',
  JR_DELETED: 'Job requisition deleted successfully',
  JR_NUMBER_EXISTS: 'Job requisition with this JR number already exists',
  BASIC_DETAILS_NOT_FOUND: 'Basic details not found for this job requisition',
  RETRIEVED_JR_DETAILS: 'Job requisition details retrieved successfully',
};

export const dashboardMessages = {
  ERROR_FETCHING_DASHBOARD_DATA: 'Error fetching dashboard data',
  DASHBOARD_DATA_RETRIEVED: 'Dashboard data retrieved successfully',
};
