import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Todo, TodoDocument } from './entities/todo.entity';
import { Model } from 'mongoose';

@Injectable()
//Connect the mongodb model with business logic
export class TodoService {
  constructor(
    @InjectModel(Todo.name)
    private todoModel: Model<TodoDocument>,
  ) {}

  //Creating a new todo
  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = new this.todoModel(createTodoDto);
    return todo.save();
  }

  //fetch all todos
  async findAll(): Promise<Todo[]> {
    return this.todoModel.find().exec();
  }

  //find a todo created by id
  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();

    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  //update a todo
  async update(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todoModel.findByIdAndUpdate(id, updateTodoDto, {
      new: true,
    });
    if (!todo) throw new NotFoundException('No todo found');
    return todo;
  }

  //deleting a todo
  async remove(id: string) {
    const todo = await this.todoModel.findByIdAndDelete(id);
    if (!todo) throw new NotFoundException('No todo found');
    return { message: 'You delelted Todo successfully' };
  }
}
