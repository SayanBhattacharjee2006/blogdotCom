//in this file services related to databases and buckets of appwrite are defined 
import conf from "../conf/conf";
import {ID, Client, Databases, Storage, Query} from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor (){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }


    async createPost({title, slug, content, featuredImage, status, userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Error at creating post",error)
        }
    }

    async deletePost( slug ){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            console.log("Error at deleting post",error);
            return false
        }
    }

    async updatePost( slug, {title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Error at updating post",error);
            
        }

    }

    async getPost( slug ){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            console.log("Error at getting post",error);
            return false
        }
    }

    async getPosts( query = [Query.equal("status", "active")] ){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                query
            )
        } catch (error) {
            console.log("Error at getting posts",error);
            return false
        }

    }


    //file upload 

    async uploadFile( file ){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
        } catch (error) {
            console.log("Error at uploading file",error);
            return false
        }
    }

    async deleteFile( fileId){
        try {
            this.bucket.deleteFile( conf.appwriteBucketId, fileId );
            return true
        } catch (error) {
            console.log("Error at deleting file",error);
            return false
        }
    }

    getFilePreview( fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        )
    }

}

const service = new Service()

export default service