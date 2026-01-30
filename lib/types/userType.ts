export type User={
    id:number
    uuid:string
    username:string
    email:string
    level:number
    access_token:string
}

export type UserReport = {
    id: number,
    user_id: number,
    another_user_id: number,
    report_id: Report
}
