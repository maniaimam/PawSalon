// Keep in sync with the app_role enum in the database and the backend.
export const ROLES = Object.freeze({
  GUEST: 'guest',
  RECEPTIONIST: 'receptionist',
  STAFF: 'staff',
  MANAGER: 'manager',
});

export const ALL_ROLES = Object.values(ROLES);

// Which roles can open each area. Used by both the router and the nav.
export const ACCESS = Object.freeze({
  dashboard: ALL_ROLES,
  guest: [ROLES.GUEST],
  frontDesk: [ROLES.RECEPTIONIST, ROLES.MANAGER],
  schedule: [ROLES.RECEPTIONIST, ROLES.STAFF, ROLES.MANAGER],
  manage: [ROLES.MANAGER],
});

export const isRole = (value) => ALL_ROLES.includes(value);
