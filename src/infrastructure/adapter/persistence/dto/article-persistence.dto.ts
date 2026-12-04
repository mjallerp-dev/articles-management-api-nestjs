export class ArticlePersistenceDto {

    public readonly id: string;
    public readonly description: string;
    public readonly provider: string;
    public readonly brand: string;
    public readonly model: string;
    public readonly category: string;
    public readonly store: string;
    public readonly quantity: number;
    public readonly purchasePrice: number;
    public readonly salePrice: number;
    public readonly iva: number;

    public constructor(
        id: string,
        description: string,
        provider: string,
        brand: string,
        model: string,
        category: string,
        store: string,
        quantity: number,
        purchasePrice: number,
        salePrice: number,
        iva: number
    ) {
        this.id = id;
        this.description = description;
        this.provider = provider;
        this.brand = brand;
        this.model = model;
        this.category = category;
        this.store = store;
        this.quantity = quantity;
        this.purchasePrice = purchasePrice;
        this.salePrice = salePrice;
        this.iva = iva;
    }
}
