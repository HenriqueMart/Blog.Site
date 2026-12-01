import React, { Children } from "react"
type PostGridCardPost = {
    children: React.ReactNode;
}

export const PostGridCard = ({children}: PostGridCardPost) => {
    return (
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children}
        </div>
    )
}