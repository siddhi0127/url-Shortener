    import { urlModel } from "../model/shortUrl.js"; 
    import type { Request, Response } from "express"; 
    import type { IShortUrl } from "../model/shortUrl.js"; // Added 'type' here to fix verbatimModuleSyntax

    export const createUrl = async (req: Request, res: Response) => {
        try {
            console.log("The full url is :", req.body.fullUrl);
            const { fullUrl } = req.body;

            if (!fullUrl) {
            return res.status(400).send({ "message": "Full URL is required" });
        }
            const urlFound = await urlModel.findOne({ fullUrl: fullUrl });
            if (urlFound) {
               return res.status(200).send(urlFound);
            } else {
                const shortUrl = await urlModel.create({ fullUrl : fullUrl });
                return res.status(201).send(shortUrl);
            }
        } catch (error:any) {
            console.error("Backend Error Details:", error);
            return res.status(500).send({ "message": "Something went wrong" ,"error":error.message});
        }
    };

    export const getAllUrl = async (req: Request, res: Response) => {
        try {
            const shortUrl = await urlModel.find().sort({createdAt:-1});
            if (shortUrl.length === 0) {
                res.status(404).send({ "Message": "Short Url not found" });
            } else {
                res.status(200).send(shortUrl);
            }
        } catch (error) {
            res.status(500).send({ "message": "Something went wrong" });
        }
    };

    export const getUrl = async (req: Request, res: Response) => {
        try {
            // 1. Force the findOne query filter to accept the IShortUrl structure
            const shortUrl = await urlModel.findOne<IShortUrl>({ shortUrl: req.params.id as any }) as IShortUrl | null;
            
            if (!shortUrl) {
                res.status(404).send({ "message": "Full Url not found!" });
            } else {
                // 2. These fields are now guaranteed to map cleanly to your interface fields
                shortUrl.clicks++;
                await shortUrl.save();
                res.redirect(`${shortUrl.fullUrl}`);
            }
        } catch (error) {
            res.status(500).send({ "message": "Something went wrong" });
        }
    };

    export const deleteUrl = async (req: Request, res: Response) => {
        try {
            const shortUrl = await urlModel.findByIdAndDelete(req.params.id);
            if (shortUrl) {
                res.status(200).send({ "message": "Requested Url successfully deleted ! " });
            } else {
                res.status(404).send({ "message": "Document not found to delete" });
            }
        } catch (error) {
            res.status(500).send({ "message": "Something went wrong" });
        }
    };
