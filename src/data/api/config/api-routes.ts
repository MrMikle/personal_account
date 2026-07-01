export const API_ROUTES = {
    auth: {
        login: '/api/Auth/login',
        refresh: '/api/Auth/refresh',
        logout: '/api/Auth/logout',
        revokeAll: '/api/Auth/revoke_all',
    },

    certificates: {
        getByOwner: (userType: string, ownerId: string) =>
            `/api/Certificates/userType/${userType}/entity/${ownerId}`,
        create: '/api/Certificates',
    },

    events: {
        getPublicList: '/api/Events/public',
        getPublicAuthList: '/api/Events/public/auth',
        getPublicById: (id: string) => `/api/Events/public/${id}`,
        isParticipant: (id: string) => `/api/Events/is_participant/${id}`,
        registerInner: '/api/Events/register/inner',
        registerExternal: '/api/Events/register/external',

        getAdminList: '/api/Events',
        create: '/api/Events',
        update: '/api/Events',
        deleteById: '/api/Events',
        getAdminById: (id: string) => `/api/Events/${id}`,
        updateStatus: '/api/Events/status',
    },

    files: {
        getById: (id: string) => `/api/Files/${id}`,
        upload: '/api/Files',
    },

    profile: {
        getProfile: '/api/Profile',
        getStudent: '/api/Profile/student',
        getEmployee: '/api/Profile/employee',
        updateAvatar: '/api/Profile/avatar',
    },

    usefulServices: {
        getList: '/api/UsefulServices',
        create: '/api/UsefulServices',
        update: (usefulServiceId: string) => `/api/UsefulServices/${usefulServiceId}`,
        deleteById: (usefulServiceId: string) => `/api/UsefulServices/${usefulServiceId}`,
    },

    user: {
        getList: '/api/User/list',
        getProfileById: (userId: string) => `/api/User/${userId}`,
        updateProfileById: (userId: string) => `/api/User/${userId}`,
        getStudentById: (userId: string) => `/api/User/${userId}/student`,
        getEmployeeById: (userId: string) => `/api/User/${userId}/employee`,
        updateAvatarById: (userId: string) => `/api/User/${userId}/avatar`,
    },
} as const;
