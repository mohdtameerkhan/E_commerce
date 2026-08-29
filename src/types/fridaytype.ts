export interface fridaySaleItem {
    id:number,
    name:string,
    category:string,
    image:string,
    url:string
}

export interface fridaySaleResponse {
    fridaySale:fridaySaleItem[]
}