export abstract class DomainEvent {

    private readonly eventName: string;
    private readonly occurredOn: Date;

    protected constructor(eventName: string) {
        this.eventName = eventName;
        this.occurredOn = new Date();
    }

    public getEventName(): string {
        return this.eventName;
    }

    public getOccurredOn(): Date {
        return new Date(this.occurredOn.getTime());
    }

    public abstract payload(): Record<string, string>;
}