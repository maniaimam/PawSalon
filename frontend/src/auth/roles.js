// Keep in sync with the app_role enum in the database and the backend.
export const ROLES = Object.freeze({
  GUEST: 'guest',
  STAFF: 'staff',
  MANAGER: 'manager',
});

export const ALL_ROLES = Object.values(ROLES);
export const STAFF_ROLES = [ROLES.STAFF, ROLES.MANAGER];

export const isRole = (value) => ALL_ROLES.includes(value);
