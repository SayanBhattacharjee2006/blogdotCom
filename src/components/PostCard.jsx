import React from 'react'
import appwriteService from "../appwrite/config";
import { Link } from 'react-router-dom';

function PostCard(
    {
        $id,
        title,
        featuredImage,
    }
) {
  return (
    <Link to={`/post/${$id}`}>
        <div className="card w-96 bg-base-100 shadow-xl">
            <figure>
                <img src={appwriteService.getFilePreview(featuredImage)} alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-xl font-bold">{title}</h2>
            </div>
        </div>
    </Link>
  )
}

export default PostCard