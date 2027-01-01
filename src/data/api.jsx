export const url = 'http://localhost:3000/candidates'
export const jobsUrl = 'http://localhost:3000/jobs'

export const readAnswer = (res) => {
    if (!res.ok) {
        throw new Error('The server said no')
    }
    return res.json()
}

export const showDate = (date) => {
    return new Date(date + 'T00:00').toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}