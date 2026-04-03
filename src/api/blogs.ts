import { blogs } from "@/data/blogs"
// import type { Blogs } from "@/types"
// import { apiFetch } from "."
// import Blog from "@/pages/Blog"

export const getBlogs = async () => {
    // apiFetch<Blog[]>('/blogs')   
    return blogs
}

export const getFeaturedBlogs = async () => {
    return blogs.slice(0, 2) 
}

export const getBlogByID = async (id: number) => {
    return blogs.find(b => b.id === id)
}