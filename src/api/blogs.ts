import { blogs } from "@/data/blogs"
import type { BlogModules, Blogs } from "@/types"
import { apiFetch } from "."
// import Blog from "@/pages/Blog"

export const getBlogs = async () => {
    return (await apiFetch<Blogs[]>(`/Blogs`))
}

export const getFeaturedBlogs = async () => {
    return (await apiFetch<Blogs[]>(`/Blogs`)).slice(0, 2)

}

export const getBlogByID = async (id: number) => {
    return apiFetch<Blogs>(`/Blogs/${id}`)
}

export const getBlogModules = async (blogId: number) => {
    return await apiFetch<BlogModules[]>(`/BlogModules/GetByBlogId/${blogId}`)
}
