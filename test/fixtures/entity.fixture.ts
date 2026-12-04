import {ArticleEntity} from "../../src/infrastructure/adapter/persistence/entity/article.entity";
import {UserEntity} from "../../src/infrastructure/adapter/persistence/entity/user.entity";
import {UserFixture} from "./user.fixture";

export class EntityFixture {

    private constructor() {}

    public static anArticleEntity(overrides: Partial<ArticleEntity> = {}): ArticleEntity {
        return {
            id: "ART-0001",
            description: "Laptop 14 inches",
            provider: "Tech Supplies",
            brand: "Lenovo",
            model: "IdeaPad 3",
            category: "electronica",
            store: "Main Store",
            quantity: 10,
            purchase_price: "1500.50",
            sale_price: "1999.99",
            iva: "19.00",
            created_at: new Date(),
            updated_at: new Date(),
            ...overrides
        };
    }

    public static aUserEntity(overrides: Partial<UserEntity> = {}): UserEntity {
        return {
            id: UserFixture.ID,
            name: UserFixture.NAME,
            email: UserFixture.EMAIL,
            password: UserFixture.PASSWORD_HASH,
            role: "MEMBER",
            status: "ACTIVE",
            created_at: new Date(),
            updated_at: new Date(),
            ...overrides
        };
    }
}
