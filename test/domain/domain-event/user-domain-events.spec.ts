import {UserFixture} from "../../fixtures/user.fixture";
import {UserCreatedDomainEvent} from "../../../src/domain/domain-event/user-created.event";
import {UserUpdatedDomainEvent} from "../../../src/domain/domain-event/user-updated.event";
import {UserDeletedDomainEvent} from "../../../src/domain/domain-event/user-deleted.event";
import {UserId} from "../../../src/domain/value-object/user-id";

describe("User domain events", () => {

    const user = UserFixture.aUser();
    const expectedPayload = {id: "user-1", name: "Ana Torres", email: "ana@example.com", role: "MEMBER", status: "PENDING"};

    it("should describe a created user without the password", () => {
        const event = new UserCreatedDomainEvent(user);

        expect(event.getEventName()).toBe("user.created");
        expect(event.getUser()).toBe(user);
        expect(event.payload()).toEqual(expectedPayload);
        expect(JSON.stringify(event.payload())).not.toContain(UserFixture.PASSWORD_HASH);
    });

    it("should describe an updated user without the password", () => {
        const event = new UserUpdatedDomainEvent(user);

        expect(event.getEventName()).toBe("user.updated");
        expect(event.getUser()).toBe(user);
        expect(event.payload()).toEqual(expectedPayload);
    });

    it("should describe a deleted user", () => {
        const userId = new UserId("user-1");

        const event = new UserDeletedDomainEvent(userId);

        expect(event.getEventName()).toBe("user.deleted");
        expect(event.getUserId()).toBe(userId);
        expect(event.payload()).toEqual({id: "user-1"});
    });

    it("should record when it happened and return a defensive copy of the date", () => {
        const before = Date.now();

        const event = new UserDeletedDomainEvent(new UserId("user-1"));
        const occurredOn = event.getOccurredOn();
        occurredOn.setFullYear(2000);

        expect(event.getOccurredOn().getTime()).toBeGreaterThanOrEqual(before);
        expect(event.getOccurredOn().getTime()).toBeLessThanOrEqual(Date.now());
    });
});
