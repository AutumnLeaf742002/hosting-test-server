import { compareSync } from 'bcrypt';
import { getHash } from '../helpers';
import { User } from '../models';

interface RegisterInterface {
    name: string
    email: string
    password: string
}

interface LoginInterface {
    email: string,
    password: string
}

export const loginService = async ({ email, password }: LoginInterface) => {

    const exist = await User.findOne({ where: { email } })

    if (!exist) throw new Error("NOT_MATCH")

    if (!compareSync(password, exist.dataValues.password)) throw new Error("NOT_MATCH")

    return {
        uid: exist.dataValues.uid,
        name: exist.dataValues.name,
        email: exist.dataValues.email,
    }
}

export const registerService = async ({ name, email, password }: RegisterInterface) => {

    const exist = await User.findOne({ where: { email } })

    if (exist) throw new Error("EMAIL_ALREADY_EXISTS")

    console.log(getHash(password))

    const userCreated = await User.create({
        name,
        email,
        password: getHash(password)
    })

    return {
        uid: userCreated.dataValues.uid,
        name: userCreated.dataValues.name,
        email: userCreated.dataValues.email,
    }
}
