import {ApiProperty} from "@nestjs/swagger";
import {ARTICLE_CATEGORIES} from "../request/create-article-rest.request";

export class ArticleRestResponse {

    @ApiProperty({example: "ART-0001"})
    public readonly id: string;

    @ApiProperty({example: "Laptop 14 inches 16GB RAM"})
    public readonly description: string;

    @ApiProperty({example: "Tech Supplies Inc"})
    public readonly provider: string;

    @ApiProperty({example: "Lenovo"})
    public readonly brand: string;

    @ApiProperty({example: "IdeaPad 3"})
    public readonly model: string;

    @ApiProperty({example: "electronica", enum: ARTICLE_CATEGORIES})
    public readonly category: string;

    @ApiProperty({example: "Main Store"})
    public readonly store: string;

    @ApiProperty({example: 10, type: "integer"})
    public readonly quantity: number;

    @ApiProperty({example: 1500.5})
    public readonly purchasePrice: number;

    @ApiProperty({example: 1999.99})
    public readonly salePrice: number;

    @ApiProperty({example: 19})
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
