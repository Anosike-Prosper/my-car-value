import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { scrypt as _scrypt, randomBytes } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt)

@Injectable()
export class AuthService {

    constructor(private usersService:UsersService){

    }

    async signup(email:string, password:string){

        const users= await this.usersService.find(email)

        if(users.length){
            throw new BadRequestException('email in use') 
        }

        //generate a salt

        const salt = randomBytes(8).toString('hex')


        //Hash the salt and password together

        const hash = (await scrypt(password, salt,32)) as Buffer


        //join the hashed result and salt together

        const result = salt + '.' + hash.toString('hex') 


        //create a user

        const user = await this.usersService.create(email, result)

        //return the user

        return user


    }


    async signin(email:string, password:string){

        const [user]= await this.usersService.find(email)

        if(!user){
            throw new NotFoundException('user not found') 
        }

        const [salt, storedHash]= user.password.split('.')

        //Hash the salt and password together

        const hash = (await scrypt(password, salt,32)) as Buffer

        if(storedHash !== hash.toString('hex')){

            throw new BadRequestException('bad password')

        }



        //return the user

        return user


    }
}


