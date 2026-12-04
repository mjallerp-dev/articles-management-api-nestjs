import {EmailDestinationModel} from "../../../src/domain/model/email-destination.model";

describe("EmailDestinationModel", () => {

    it("should keep the trimmed values", () => {
        const destination = new EmailDestinationModel(" ana@example.com ", " Ana ", " Subject ", " Body ");

        expect(destination).toEqual({destinationEmail: "ana@example.com", destinationName: "Ana", subject: "Subject", body: "Body"});
    });

    it.each([
        [0, "The destination email is required."],
        [1, "The destination name is required."],
        [2, "The subject is required."],
        [3, "The message body is required."]
    ])("should reject a blank field at position %p", (position, message) => {
        for (const blank of [null, "", "   "]) {
            const values = ["ana@example.com", "Ana", "Subject", "Body"] as (string | null)[];
            values[position] = blank;

            expect(() => new EmailDestinationModel(...(values as [string, string, string, string]))).toThrow(message);
        }
    });
});
