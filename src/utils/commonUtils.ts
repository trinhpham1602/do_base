const sleep = (ms: number): Promise<void> => {
    return new Promise<void>((resolve) => {
        return setTimeout(resolve, ms)
    })
}

const commonUtils = {
    sleep
}
export default commonUtils;