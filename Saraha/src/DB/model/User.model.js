import mongoose, { version } from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum, towFactorStatusEnum } from "../../common/enum/index.js";

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true, minLength: 2, maxLength: 25, },
    lastName: { type: String, required: true, trim: true, minLength: 2, maxLength: 25, },
    email: { type: String, required: true, unique: true, },
    password: { type: String, required: function(){
        return this.provider == ProviderEnum.SYSTEM
    }, },
    phone: { type: String, minLength: 11, },
    DOB: Date,
    confirmEmail: Date,
    image: String,
    coverimage: [String],
    ChangeCredentialsTime: Date,    
    gender: {
        type: Number,
        enum: Object.values(GenderEnum),
        default: GenderEnum.MALE
    },
    role: {
        type: Number,
        enum: Object.values(RoleEnum),
        default: RoleEnum.USER
    },
    twoFactorEnabled: {
        type: Number,
        enum: Object.values(towFactorStatusEnum),
        default: towFactorStatusEnum.DISABLED
    },
    provider: {
        type: Number,
        enum: Object.values(ProviderEnum),
        default: ProviderEnum.SYSTEM
    }
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true }
})

userSchema.virtual("userName").set(function (value) {
    const [firstName, lastName] = value?.split(" ") || []
    this.set({ firstName, lastName })
}).get(function () {
    return `${this.firstName} ${this.lastName}`
})
export const UserModel = mongoose.model.User || mongoose.model("User", userSchema)