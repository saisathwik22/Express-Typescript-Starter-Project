import logger from "../config/logger.config";
import User from "../db/models/user"
import { createUserDTO } from "../dto/user.dto"
import { NotFoundError } from "../utils/errors/app.error";

export const createUser = async (userData: createUserDTO) => {
    const user = await User.create({
        name: userData.name,
        email: userData.email
    });

    logger.info(`User is Created : ${user.id}`);

    return user;
}

export const getUserById = async (id: number) => {
    const user = await User.findByPk(id);

    if(!user){
        logger.info(`User not found: ${id}`)
        throw new NotFoundError(`User not found by this ${id}`)
    }

    logger.info(`User found ${user.id}`)

    return user;
}

export const getAllUser =  async () => {
    const allUser = await User.findAll()

    logger.info(`Fetched ${allUser.length} users successfully`)

    return allUser;
}


export const deleteUserById = async (id: number) => {
    const deleteUser = await User.destroy({
        where: { id }
    })

    if (!deleteUser) {
        logger.warn(`User deletion failed - user not found`, {
            userId: id
        })

        throw new NotFoundError(`User not found with id: ${id}`)
    }

    logger.info(`User deleted successfully`, {
        userId: id,
        deletedCount: deleteUser
    })

    return deleteUser;
}