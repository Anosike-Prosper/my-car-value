import { createParamDecorator, ExecutionContext } from "@nestjs/common";


export const CurrentUser= createParamDecorator(
    (data:never, context:ExecutionContext)=>{
        const request = context.switchToHttp().getRequest()

        console.log('requesttttttt', request.session)

        return request.CurrentUser

    }
)