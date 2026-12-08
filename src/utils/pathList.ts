import { href } from 'react-router-dom';

const PATH_PATTERNS = {
    root: {
        home: '/',
        notFound: '*',
        banned: '/banned',
    },
    authAndUser: {
        login: '/login',
        register: '/register',
        chat: '/chat',
        profile: '/profile/:username',
        editProfile: '/settings',
    },
    rooms: {
        rooms: '/rooms',
        room: '/room/:id',
        joinRoom: '/room/:id/join',
    },
    economy: {
        leaderboard: '/leaderboard',
    },
    shop: {
        shop: '/shop',
    },
    fightClub: {
        lobby: '/lobby',
        duel: '/duel',
    },
    admin: {
        adminDashboard: '/admin',
        adminUserPanel: '/admin/users/:userId',
        adminRoomPanel: '/admin/rooms/:roomId',
        adminMessagePanel: '/admin/messages',
        adminFightLogs: '/admin/fight-logs',
    },
} as const;

export const PATH = {
    ...PATH_PATTERNS,
    authAndUser: {
        ...PATH_PATTERNS.authAndUser,
        href: {
            profile: (username: string) => href(PATH_PATTERNS.authAndUser.profile, { username }),
        },
    },
    rooms: {
        ...PATH_PATTERNS.rooms,
        href: {
            room: (id: string | number) => href(PATH_PATTERNS.rooms.room, { id: String(id) }),
            joinRoom: (id: string | number) =>
                href(PATH_PATTERNS.rooms.joinRoom, { id: String(id) }),
        },
    },
    shop: PATH_PATTERNS.shop,
    economy: PATH_PATTERNS.economy,
    fightClub: {
        ...PATH_PATTERNS.fightClub,
        href: {
            duel: (params: URLSearchParams) =>
                `${PATH_PATTERNS.fightClub.duel}?${params.toString()}`,
        },
    },
    admin: {
        ...PATH_PATTERNS.admin,
        href: {
            userPanel: (userId: string | number) =>
                href(PATH_PATTERNS.admin.adminUserPanel, { userId: String(userId) }),
            roomPanel: (roomId: string | number) =>
                href(PATH_PATTERNS.admin.adminRoomPanel, { roomId: String(roomId) }),
        },
    },
} as const;
