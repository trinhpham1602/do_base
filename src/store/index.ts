import { create } from 'zustand'

type AppActionType = {
    initData: () => void,
    addUsers: (users: []) => void
    addJobs: (jobs: []) => void
}
type AppStoreType = {
    users: []
    jobs: []
}

export const useAppStore = create<AppStoreType & AppActionType>()((set) => {
    return {
        addUsers: (seletedUsers) => {
            set((current) => { return { users: [...current.users, ...seletedUsers] } })
        },
        addJobs: (jobs) => {
            set((current) => { return { jobs: [...current.jobs, ...jobs] } })
        },
        initData: () => {
            set(() => { return { users: [], jobs: [] } })
        },
        users: [],
        jobs: []
    }
})
