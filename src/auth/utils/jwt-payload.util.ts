const ELEVATED_POSITIONS = ['04', '05', '06', 'dev'];
const ELEVATED_TYPE_POSITIONS = [
  '04',
  '05',
  '06',
  'directivo',
  'administrativo',
  'admin',
  'administrtativo',
  'dev',
];

export function buildJwtPayload(user: {
  id: number;
  email: string;
  type_user?: string | null;
  employees?: {
    position?: string | null;
    type_position?: string | null;
    employee_number?: string | null;
  } | null;
}) {
  return {
    sub: user.id,
    email: user.email,
    type_user: user.type_user ?? null,
    position: user.employees?.position ?? null,
    type_position: user.employees?.type_position ?? null,
    employee_number: user.employees?.employee_number ?? null,
  };
}

function normalize(value?: string | null) {
  return String(value ?? '')
    .toLowerCase()
    .trim();
}

function rawTrim(value?: string | null) {
  return String(value ?? '').trim();
}

export function hasElevatedEmployeeAccess(payload: {
  position?: string | null;
  type_position?: string | null;
  type_user?: string | null;
}): boolean {
  if (normalize(payload.type_user) === 'sistemas') {
    return true;
  }

  const position = rawTrim(payload.position);
  const typePosition = normalize(payload.type_position);
  const rawTypePosition = rawTrim(payload.type_position);

  if (ELEVATED_POSITIONS.includes(position)) {
    return true;
  }

  if (
    ELEVATED_TYPE_POSITIONS.includes(typePosition) ||
    ELEVATED_TYPE_POSITIONS.includes(rawTypePosition)
  ) {
    return true;
  }

  return false;
}

export function isOperativoOficial(payload: {
  position?: string | null;
  type_position?: string | null;
}): boolean {
  return (
    normalize(payload.position) === 'oficial' ||
    normalize(payload.type_position) === 'oficial'
  );
}

export function canAccessEmployeeRecord(
  payload: {
    position?: string | null;
    type_position?: string | null;
    employee_number?: string | null;
    type_user?: string | null;
  },
  requestedEmployeeNumber: string,
): boolean {
  if (!payload?.employee_number && normalize(payload.type_user) !== 'sistemas') {
    return false;
  }

  if (hasElevatedEmployeeAccess(payload)) {
    return true;
  }

  if (isOperativoOficial(payload)) {
    return payload.employee_number === requestedEmployeeNumber;
  }

  return false;
}

/** Menú / rutas de app: espejo de reglas del front */
const ALL_MENU_ROUTES = [
  'wellcome',
  'workForce',
  'all-bases',
  'typeToVehicles',
  'type-tools',
  'sumarys',
  'stadistics',
  'services',
  'system-C-I',
  'settings',
];

export function getAllowedMenuRoutes(payload: {
  type_user?: string | null;
  position?: string | null;
  type_position?: string | null;
}): string[] {
  const typeUser = normalize(payload.type_user);
  const position = normalize(payload.position);
  const typePosition = normalize(payload.type_position);
  const rawPosition = rawTrim(payload.position);
  const rawTypePosition = rawTrim(payload.type_position);

  if (typeUser === 'sistemas' || position === 'dev' || typePosition === 'dev') {
    return [...ALL_MENU_ROUTES];
  }

  if (typeUser === 'invitado') {
    return ['wellcome', 'stadistics', 'typeToVehicles', 'settings'];
  }

  if (typeUser === 'voluntario') {
    return ['wellcome', 'services', 'typeToVehicles', 'type-tools', 'settings'];
  }

  if (
    ELEVATED_POSITIONS.includes(rawPosition) ||
    ELEVATED_TYPE_POSITIONS.includes(typePosition) ||
    ELEVATED_TYPE_POSITIONS.includes(rawTypePosition)
  ) {
    return [...ALL_MENU_ROUTES];
  }

  // oficial / empleado operativo
  return [
    'wellcome',
    'all-bases',
    'typeToVehicles',
    'type-tools',
    'services',
    'settings',
  ];
}

export function canAccessMenuRoute(
  payload: {
    type_user?: string | null;
    position?: string | null;
    type_position?: string | null;
  },
  routeKey: string,
): boolean {
  return getAllowedMenuRoutes(payload).includes(routeKey);
}
