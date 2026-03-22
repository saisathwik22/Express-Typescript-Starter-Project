import { createUserDTO } from "../dto/user.dto";
import { createUser, deleteUserById, getAllUser, getUserById } from "../repositories/user.repositry";


export const createUserService = async (userData: createUserDTO) => {
    const user = await createUser(userData)
    return user;
}

export const getUserBYIdService = async (id: number) => {
    const user = await getUserById(id);
    return user;
}

export const getAllUserService = async () => {
    const allUser = await getAllUser();
    return allUser;
}

export const deleteAllUserService = async (id: number) => {
    const deleteUser = await deleteUserById(id)
    return deleteUser;
}