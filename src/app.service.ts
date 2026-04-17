import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  // getHello(): string {
  //   return 'Hello World!';
  // }
  getProfile(){
    return {
      name: "Nguyễn Văn Phú",
      school: "Trường Cao Đăng Công Nghiệp Huế",
      skills: ["ReactJS","Node.js", "PHP", "TypeScript"],
      status: "Đang Học NestJS"
    };
  }

  getHelo(){
    return "Xin Chào";
  }
}
