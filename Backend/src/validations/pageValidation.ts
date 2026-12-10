import Joi from "joi";
import { Request, Response, NextFunction } from "express";

export const createPage = Joi.object({
    type: Joi.string().required().example("policy").messages({
        "string.empty": "Type is required",
    }),
    title: Joi.string().required().example("Privacy Policy").messages({
        "string.empty": "Title is required",
    }),
    titlePl: Joi.string().optional().allow("", null),
    content: Joi.string().required().example("Content for Privacy Policy").messages({
        "string.empty": "Content is required",
    }),
    contentPl: Joi.string().optional().allow("", null),
})

export const validateCreatePage = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = createPage.validate(req.body);
    if (error) {
        res.status(400).json({
            message: error.details[0].message
        })
        return
    }
    next();
}

export const updatePage = Joi.object({
    type: Joi.string().optional().allow("").example("policy"),
    title: Joi.string().optional().allow("").example("Privacy Policy"),
    titlePl: Joi.string().optional().allow("", null),
    content: Joi.string().optional().allow("").example("Content for Privacy Policy"),
    contentPl: Joi.string().optional().allow("", null),
});

export const validateUpdatePage = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = updatePage.validate(req.body);
    if (error) {
        res.status(400).json({
            message: error.details[0].message
        });
        return;
    }
    next();
};




