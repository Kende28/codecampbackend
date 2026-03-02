import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/prisma.service';
import { records_type } from 'generated/prisma/enums';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService){}

  create(createCourseDto: CreateCourseDto) {
    return this.prisma.course.create({data: createCourseDto});
  }

  findAll() {
    return this.prisma.course.findMany();
  }

  apply(id: number) {
    const course = this.prisma.course.findUnique({where: {id}})
    const application = {
      kind: "application",
      course_id: parseInt(course.id),
      paid_at: Date.now(),
      paid_amount: (course.type == records_type.group)? course.length * 600 || course.length * 600 * 90 / 100,

    }
    return this.prisma.appplication.create(application);
  }

}
