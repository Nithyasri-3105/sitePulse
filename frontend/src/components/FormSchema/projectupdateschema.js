import z from "zod";

export const projectupdateschema = z.object({
    progress: z.coerce.number()
        .min(0, "Minimum 0%")
        .max(100, "Maximum 100%"),

    status: z.string().min(1, "Select status"),

    endDate: z.string().min(1, "Select completion date")
});