import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'
import { User } from '../users/user.schema'

@Schema({timestamps: true})
export class Note extends Document {
    @Prop({required: true})
    title: string

    @Prop({required: true})
    content: string

    @Prop({required: true, ref: 'User'})
    userId: User
}

export const NoteSchema = SchemaFactory.createForClass(Note)