import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import * as bcrypt from 'bcryptjs'
import { User } from '../users/user.schema'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) 
        private readonly userModel: Model<User>,
        private readonly jwtService: JwtService
    ) {}

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.userModel.findOne({
            email
        })
        if (user && await bcrypt.compare(password, user.password)) {
            const { password, ...result } = user.toObject()
            return result
        }
        return null
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user._id }
        return {
            access_token: this.jwtService.sign(payload),
            userId: payload.sub
        }
    }

    async register(registerDto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(registerDto.password, 10)

        const user = new this.userModel({
            ...registerDto,
            password: hashedPassword
        })

        await user.save()

        const { password, ...result } = user.toObject()
        return result
    }   
}