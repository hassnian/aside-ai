import { Document } from "../types/models.js";
import { DocumentRepository } from "../repositories/documentRepository.js";

export default class DocumentService {

  constructor(private documentRepository: DocumentRepository) {}

  async create(params: Pick<Document, 'user_id'>) {
    try {
      const document = await this.documentRepository.insert(params)

      return {
        id: document.id
      }
    } catch (error) {
      throw error
    }
  }
}
