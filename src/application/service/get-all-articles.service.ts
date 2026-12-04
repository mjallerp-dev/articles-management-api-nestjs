import {Injectable} from "@nestjs/common";
import {GetAllArticlesUseCase} from "../port/in/get-all-articles.use-case";
import {GetAllArticlesPort} from "../port/out/get-all-articles.port";
import {ArticleModel} from "../../domain/model/article.model";

@Injectable()
export class GetAllArticlesService implements GetAllArticlesUseCase {

    private readonly getAllArticlesPort: GetAllArticlesPort;

    public constructor(getAllArticlesPort: GetAllArticlesPort) {
        this.getAllArticlesPort = getAllArticlesPort;
    }

    public async execute(): Promise<ArticleModel[]> {
        return this.getAllArticlesPort.getAll();
    }
}
