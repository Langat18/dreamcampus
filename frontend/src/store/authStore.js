import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user:       null,
      token:      null,
      isLoggedIn: false,
      role:       null,
      campusId:   null,
      deptId:     null,

      setAuth(user, token) {
        localStorage.setItem('ksg_token', token)
        set({
          user,
          token,
          isLoggedIn: true,
          role:       user.role,
          campusId:   user.campus?.id ?? null,
          deptId:     user.department?.id ?? null,
        })
      },

      clearAuth() {
        localStorage.removeItem('ksg_token')
        set({
          user: null, token: null, isLoggedIn: false,
          role: null, campusId: null, deptId: null,
        })
      },

      updateUser(partial) {
        const current = get().user
        if (!current) return
        set({ user: { ...current, ...partial } })
      },
    }),
    {
      name: 'ksg_auth',
      partialize: (state) => ({
        user:       state.user,
        token:      state.token,
        isLoggedIn: state.isLoggedIn,
        role:       state.role,
        campusId:   state.campusId,
        deptId:     state.deptId,
      }),
    }
  )
)

export const useUser         = () => useAuthStore((s) => s.user)
export const useRole         = () => useAuthStore((s) => s.role)
export const useIsLoggedIn   = () => useAuthStore((s) => s.isLoggedIn)
export const useIsStaff      = () => useAuthStore((s) => ['staff', 'dept_head', 'campus_admin', 'super_admin'].includes(s.role))
export const useIsManagement = () => useAuthStore((s) => ['campus_admin', 'super_admin'].includes(s.role))
export const useIsSuperAdmin = () => useAuthStore((s) => s.role === 'super_admin')
export const useIsCampusAdmin= () => useAuthStore((s) => ['campus_admin', 'super_admin'].includes(s.role))