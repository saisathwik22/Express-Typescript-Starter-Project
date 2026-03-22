import { NextFunction, Request, Response } from "express";
import { createUserService, deleteAllUserService, getAllUserService, getUserBYIdService } from "../services/user.service";


export const createUserHandler = async (req: Request, res: Response, next: NextFunction) => {
    // 1. call the srevice layer
    const userResponse = await createUserService(req.body)

    // 2. send the response
    res.status(201).json({
        message: "User is created",
        data: userResponse,
        success: true
    })
}

export const getUserBYIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    // 1. call the service layer
    const userResponse = await getUserBYIdService(Number(req.params.id))

    // 2. send the response
    res.status(201).json({
        message: "User found Successfully",
        data: userResponse,
        success: true
    })
}

export const getAllUserHandler = async (req: Request, res: Response, next: NextFunction) => {
    // 1. call the service layer
    const allUserResponse = await getAllUserService()

    // 2. send the response
    res.status(201).json({
        message: "All users fetched successfull",
        data: allUserResponse,
        success: true
    })
}

export const deleteUserHandler = async (req: Request, res: Response, next: NextFunction) => {
    //1. call the service layer
    const deleteUserResponse = await deleteAllUserService(Number(req.params.id))

    // 2. send the resposne
    res.status(200).json({
        message: "User deleted successfully ",
        data: deleteUserResponse,
        success: true
    })
}