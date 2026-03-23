import { blogs } from "@/data/blogs"

export const getBlogs = async () => {
    return blogs
}

export const getFeaturedBlogs = async () => {
    return blogs.slice(0, 2)
}

export const getBlogByID = async (id: number) => {
    return blogs.find(b => b.id === id)
}