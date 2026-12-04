import {OmitType} from "@nestjs/swagger";
import {CreateArticleRestRequest} from "./create-article-rest.request";

export class UpdateArticleRestRequest extends OmitType(CreateArticleRestRequest, ["id"] as const) {}
