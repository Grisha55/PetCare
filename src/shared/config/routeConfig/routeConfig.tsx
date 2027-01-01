import type { ComponentType } from 'react'
import { MainPage } from '../../../pages/MainPage'
import { PassportPage } from '../../../pages/PassportPage'
import ProfilePage from '../../../pages/ProfilePage'
import { RegistrationPage } from '../../../pages/RegistrationPage/ui/RegistrationPage/RegistrationPage'
import SettingsPage from '../../../pages/SettingsPage'
import { TipsPage } from '../../../pages/TipsPage'
import LoginPage from '../../../pages/LoginPage'
import ResetPasswordPage from '../../../pages/ResetPasswordPage'
import PetMedicalHistoryPage  from '../../../pages/pet-medical-history/ui/PetMedicalHistoryPage'
import { ForbiddenPage } from '../../../pages/ForbiddenPage/ForbiddenPage'
import type { UserRole } from '../../lib/authorization/types'
import { UsersPage } from '../../../features/admin/UsersPage'
// import { withTheme } from '../../../app/providers/ThemeProvider'

export interface AppRoute {
	path: string
	component: ComponentType
  roles?: UserRole[];
}

export const AppRoutes = {
	LOGIN: 'login',
	REGISTRATION: 'registration',
	TIPS: 'tips',
	PROFILE: 'profile',
	RESET_PASSWORD: 'reset-password',
  PET_MEDICAL_HISTORY: 'pet-medical-history',
} as const;

export type AppRoutes = typeof AppRoutes[keyof typeof AppRoutes]

// eslint-disable-next-line
export const routeConfig: Record<string, AppRoute> = {
	[AppRoutes.LOGIN]: {
		path: '/login',
		component: LoginPage,
	},
	[AppRoutes.REGISTRATION]: {
		path: '/registration',
		component: RegistrationPage,
	},
	[AppRoutes.RESET_PASSWORD]: {
		path: '/reset-password',
		component: ResetPasswordPage
	},
	main: {
		path: '/',
		component: MainPage,
	},
	passport: {
		path: '/passport',
		component: PassportPage,
	},
  adminUsers: {
    path: '/admin/users',
    component: UsersPage,
    roles: ['admin'],
  },
  forbidden: {
    path: '/forbidden',
    component: ForbiddenPage,
  },
	[AppRoutes.PROFILE]: {
		path: '/profile',
		component: ProfilePage,
	},
	settings: {
		path: '/settings',
		component: SettingsPage,
	},
	[AppRoutes.TIPS]: {
		path: '/tips',
		component: TipsPage,
	},
  [AppRoutes.PET_MEDICAL_HISTORY]: {
    path: '/pets/:petId/medical',
    component: PetMedicalHistoryPage
  }
}
