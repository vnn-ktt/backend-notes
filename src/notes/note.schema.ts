import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'
import { User } from '../users/user.schema'

@Schema({timestamps: true})
export class Note extends Document {
    @Prop({required: true})
    title: string

    @Prop({required: true})
    content: string

    @Prop({
        type: Types.ObjectId,
        ref: User.name,
        required: true,
    })
    userId: Types.ObjectId;
}

export const NoteSchema = SchemaFactory.createForClass(Note)