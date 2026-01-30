import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * entity is mostly for TypeORM that SQL Database but @Schema decorator
 * allows us use this entity for mongodb,
 * it combines our class with Mongoose documents
 */

export type TodoDocument = Todo & Document;

@Schema() //This decorator tells nestjs its a MongoDB collection
export class Todo {
  @Prop({ required: true }) //this property defines a field in mongodb which cannot be left empty
  title: string;

  @Prop({ default: false })
  completed: boolean;
  //by defaults a todo is false and needs to be stated
}

export const TodoSchema = SchemaFactory.createForClass(Todo);
//Changes the class into a real MongoDB schema
