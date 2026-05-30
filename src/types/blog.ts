export interface Blog {
    id:string,
    title:string,
    slug:string,
    shortContent:string,
    fullContent:string,
    coverImage: string,
    additionalImages:string[],
    viewCount:number,
    likes:number,
    category:string,
    status:'publish' | 'unpublish',
    createdAt:string,
    updatedAt:string,

}

export interface Comment {
    id:string,
    blogId:string,
    senderName:string,
    commentText:string,
    status:'pending'|'approved'|'rejected',
    createdAt:string,
    updatedAt:string
}