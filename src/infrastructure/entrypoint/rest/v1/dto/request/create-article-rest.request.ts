import {ApiProperty} from "@nestjs/swagger";
import {IsDefined, IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Max, Min, MinLength} from "class-validator";

export const ARTICLE_CATEGORIES = [
    "electronica", "ropa", "calzado", "alimentos", "bebidas", "hogar",
    "belleza", "deportes", "papeleria", "ferreteria", "otros"
];

export class CreateArticleRestRequest {

    @ApiProperty({description: "Unique article identifier.", example: "ART-0001"})
    @IsString({message: "id must be a string"})
    @IsNotEmpty({message: "id must not be blank"})
    public readonly id: string;

    @ApiProperty({description: "Article description.", example: "Laptop 14 inches 16GB RAM", minLength: 3})
    @IsString({message: "description must be a string"})
    @IsNotEmpty({message: "description must not be blank"})
    @MinLength(3, {message: "description must have at least 3 characters"})
    public readonly description: string;

    @ApiProperty({description: "Provider name.", example: "Tech Supplies Inc", minLength: 3})
    @IsString({message: "provider must be a string"})
    @IsNotEmpty({message: "provider must not be blank"})
    @MinLength(3, {message: "provider must have at least 3 characters"})
    public readonly provider: string;

    @ApiProperty({description: "Brand.", example: "Lenovo", minLength: 3})
    @IsString({message: "brand must be a string"})
    @IsNotEmpty({message: "brand must not be blank"})
    @MinLength(3, {message: "brand must have at least 3 characters"})
    public readonly brand: string;

    @ApiProperty({description: "Model.", example: "IdeaPad 3", minLength: 3})
    @IsString({message: "model must be a string"})
    @IsNotEmpty({message: "model must not be blank"})
    @MinLength(3, {message: "model must have at least 3 characters"})
    public readonly model: string;

    @ApiProperty({description: "Category (case insensitive).", example: "electronica", enum: ARTICLE_CATEGORIES})
    @IsString({message: "category must be a string"})
    @IsNotEmpty({message: "category must not be blank"})
    public readonly category: string;

    @ApiProperty({description: "Store where the article is available.", example: "Main Store", minLength: 3})
    @IsString({message: "store must be a string"})
    @IsNotEmpty({message: "store must not be blank"})
    @MinLength(3, {message: "store must have at least 3 characters"})
    public readonly store: string;

    @ApiProperty({description: "Units in stock.", example: 10, minimum: 0, type: "integer"})
    @IsDefined({message: "quantity must not be null"})
    @IsInt({message: "quantity must be a whole number"})
    @Min(0, {message: "quantity must be greater than or equal to zero"})
    public readonly quantity: number;

    @ApiProperty({description: "Purchase price. Rounded to 2 decimals.", example: 1500.5, minimum: 0, exclusiveMinimum: true})
    @IsDefined({message: "purchasePrice must not be null"})
    @IsNumber({}, {message: "purchasePrice must be a number"})
    @IsPositive({message: "purchasePrice must be greater than zero"})
    public readonly purchasePrice: number;

    @ApiProperty({description: "Sale price. Rounded to 2 decimals.", example: 1999.99, minimum: 0, exclusiveMinimum: true})
    @IsDefined({message: "salePrice must not be null"})
    @IsNumber({}, {message: "salePrice must be a number"})
    @IsPositive({message: "salePrice must be greater than zero"})
    public readonly salePrice: number;

    @ApiProperty({description: "IVA percentage, from 0 to 100. Rounded to 2 decimals.", example: 19, minimum: 0, maximum: 100})
    @IsDefined({message: "iva must not be null"})
    @IsNumber({}, {message: "iva must be a number"})
    @Min(0, {message: "iva must be greater than or equal to zero"})
    @Max(100, {message: "iva must be less than or equal to one hundred"})
    public readonly iva: number;
}
