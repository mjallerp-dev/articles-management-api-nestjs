import {INestApplication} from "@nestjs/common";
import request from "supertest";
import {HealthController} from "../../../../../../src/infrastructure/entrypoint/rest/v1/controller/health.controller";
import {WebAppFixture} from "../../../../../fixtures/web-app.fixture";

describe("HealthController", () => {

    let app: INestApplication;

    beforeAll(async () => {
        app = await WebAppFixture.start([HealthController], []);
    });

    afterAll(async () => app.close());

    it("should answer UP with the name and version from package.json, without a token", async () => {
        const response = await request(app.getHttpServer()).get("/health");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({status: "UP", name: "articles-management-api-nestjs", version: "0.0.1"});
    });
});
