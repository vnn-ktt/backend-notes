import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Note } from './note.schema'
import { CreateNoteDto } from './dto/create-note.dto'
import { UpdateNoteDto } from './dto/update-note.dto'

@Injectable()
export class NotesService {
    constructor(
        @InjectModel(Note.name) 
        private readonly noteModel: Model<Note>
    ) {}

    async create(
        createNoteDto: CreateNoteDto, 
        userId: string
    ) {
        const note = new this.noteModel({
        ...createNoteDto,
        userId,
        })
        return note.save()
    }

    async findAll(userId: string) {
        return this.noteModel.find({ userId }).sort({ updatedAt: -1 })
    }

    async findOne(id: string, userId: string) {
        const note = await this.noteModel.findOne({ 
            _id: id, userId 
        });
        if (!note) {
            throw new NotFoundException('Note not found');
        }
        return note;
    }

    async update(
        id: string, 
        updateNoteDto: UpdateNoteDto, 
        userId: string
    ) {
    const note = await this.noteModel.findOneAndUpdate(
      { _id: id, userId },
      updateNoteDto,
      { new: true },
    );
    
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    
    return note;
  }

  async remove(id: string, userId: string) {
    const result = await this.noteModel.deleteOne({
        _id: id,
        userId
    })
    if (result.deletedCount === 0) {
        throw new NotFoundException('Note not found')
    }
  }
}