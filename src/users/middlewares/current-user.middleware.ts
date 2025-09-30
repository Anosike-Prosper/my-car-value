import { NestMiddleware, Injectable} from "@nestjs/common";
import { UsersService } from "../users.service";
import { Request, Response, NextFunction } from "express";
import { User } from "../user.entity";


declare global {
    namespace Express{
        interface Request{
            CurrentUser?:User | null
        }
    }
}

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware{


    private usersService:UsersService
        constructor(usersService:UsersService){
        this.usersService = usersService

    }


    async use(req: Request, res: Response, next: NextFunction) {

             const {userId} = req.session || {}

        if(userId){

            const user= await this.usersService.findOne(userId)
            
            req.CurrentUser= user

        }


        next()

        
    }
 
   

}