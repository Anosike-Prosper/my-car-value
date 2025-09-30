import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Authentication system (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('handles a signup request', async() => {

    const email= "newton2@gmail.com"
    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({email:"newton2@gmail.com", password:"test2345"})
      .expect(201)
      .then((res)=>{

        const {id, email} = res.body
        expect(id).toBeDefined()
        expect(email).toEqual(email)

      })
       

      
      
  });


  it('signs up as a new user then get the currently signed up user', async() => {

    const email= "kkkcc@gmail.com"
    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({email, password:"teuyyggg"})
      .expect(201)

      const cookie = res.get('Set-Cookie')!
    
      console.log('the cookieeeeeeeeeeeee', cookie)


       const {body}= await request(app.getHttpServer())
      .get('/auth/whoami')
      .set('Cookie', cookie)
      .expect(200)



      expect(body.email).toEqual(email)
      
      
  });
});
