import mongoose from "mongoose";
import { nanoid } from "nanoid";

// 1. Define the TypeScript structure for your document
export interface IShortUrl extends mongoose.Document {
    fullUrl: string;
    shortUrl: string;
    clicks: number;
    createdAt: Date;
    updatedAt: Date;
}

// 2. Create the schema mapped to your interface types
const shortUrlSchema = new mongoose.Schema<IShortUrl>({
    fullUrl: {
        type: String,
        required: true
    },
    shortUrl: {
        type: String,
        required: true,
        default: () => nanoid().substring(0, 10),
    },
    clicks: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
});

// 3. Export the model cleanly
export const urlModel = mongoose.model<IShortUrl>("ShortUrl", shortUrlSchema);
