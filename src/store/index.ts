import { JobType, UserType } from "@/components/grid"
import { create } from 'zustand'
import userData from "../data/user.json";
import jobData from "../data/job.json";

type AppActionType = {
    initData: () => void,
    addUsers: (users: UserType[]) => void
    addJobs: (jobs: JobType[]) => void
}
type AppStoreType = {
    users: UserType[]
    jobs: JobType[]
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
            set(() => { return { users: userData, jobs: jobData } })
        },
        users: userData,
        jobs: jobData
    }
})
