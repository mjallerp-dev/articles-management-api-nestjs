import {ArticleCategory} from "../enum/article-category.enum";
import {ArticleBrand} from "../value-object/article-brand";
import {ArticleDescription} from "../value-object/article-description";
import {ArticleId} from "../value-object/article-id";
import {ArticleIva} from "../value-object/article-iva";
import {ArticleModelo} from "../value-object/article-modelo";
import {ArticleProvider} from "../value-object/article-provider";
import {ArticlePurchasePrice} from "../value-object/article-purchase-price";
import {ArticleQuantity} from "../value-object/article-quantity";
import {ArticleSalePrice} from "../value-object/article-sale-price";
import {ArticleStore} from "../value-object/article-store";

export class ArticleModel {

    public readonly id: ArticleId;
    public readonly description: ArticleDescription;
    public readonly provider: ArticleProvider;
    public readonly brand: ArticleBrand;
    public readonly model: ArticleModelo;
    public readonly category: ArticleCategory;
    public readonly store: ArticleStore;
    public readonly quantity: ArticleQuantity;
    public readonly purchasePrice: ArticlePurchasePrice;
    public readonly salePrice: ArticleSalePrice;
    public readonly iva: ArticleIva;

    public constructor(
        id: ArticleId,
        description: ArticleDescription,
        provider: ArticleProvider,
        brand: ArticleBrand,
        model: ArticleModelo,
        category: ArticleCategory,
        store: ArticleStore,
        quantity: ArticleQuantity,
        purchasePrice: ArticlePurchasePrice,
        salePrice: ArticleSalePrice,
        iva: ArticleIva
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

    public static create(
        id: ArticleId,
        description: ArticleDescription,
        provider: ArticleProvider,
        brand: ArticleBrand,
        model: ArticleModelo,
        category: ArticleCategory,
        store: ArticleStore,
        quantity: ArticleQuantity,
        purchasePrice: ArticlePurchasePrice,
        salePrice: ArticleSalePrice,
        iva: ArticleIva
    ): ArticleModel {
        return new ArticleModel(id, description, provider, brand, model, category, store, quantity, purchasePrice, salePrice, iva);
    }
}
