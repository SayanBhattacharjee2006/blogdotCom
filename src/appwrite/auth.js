import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthServise {
    client = new Client();
    account;

    constryctor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
            
        this.account = new Account(this.client);
    }

    async createUser({email,password,name}){
        try {
            const user = await this.account.create(ID.unique(),email,password,name);
            if (user) {
                return this.login({email,password})
            }else{
                return user
            }
        } catch (error) {
            throw error
        }
    }

    async login(){
        try {
            const result = await this.account.createEmailPasswordSession(email,password);
            console.log(result)
            return result
        } catch (error) {
            throw error
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite serive :: logout :: error", error);
        }
    }


}

const authService = new AuthServise();

export default authService