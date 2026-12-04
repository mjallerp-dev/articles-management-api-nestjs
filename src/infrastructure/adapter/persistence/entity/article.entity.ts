export interface ArticleEntity {

    id: string;
    description: string;
    provider: string;
    brand: string;
    model: string;
    category: string;
    store: string;
    quantity: number;
    purchase_price: string;
    sale_price: string;
    iva: string;
    created_at: Date;
    updated_at: Date;
}
