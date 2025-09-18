import React from 'react';
import { useAppSelector } from '@/store/useStoreHooks';
import type { Role } from '@/types';

type Props = {
  allow: Role | Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

const RoleGate: React.FC<Props> = ({ allow, children, fallback = null }) => {
  const role = useAppSelector(s => s.auth.user?.role);
  const allowed = Array.isArray(allow) ? allow : [allow];
  if (role && allowed.includes(role)) return <>{children}</>;
  return <>{fallback}</>;
};

export default RoleGate;


