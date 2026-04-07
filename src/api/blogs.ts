import { blogs } from "@/data/blogs"
import type { Blogs } from "@/types"
import { apiFetch } from "."
// import Blog from "@/pages/Blog"

export const getBlogs = async () => {
    const res = await apiFetch<Blogs[]>('/Blogs')
    if (res.length === 0) {
        return blogs
    }else{
        return res
    }
}

export const getFeaturedBlogs = async () => {
    return blogs.slice(0, 2)
}

export const getBlogByID = async (id: number) => {
    return blogs.find(b => b.id === id)
}

