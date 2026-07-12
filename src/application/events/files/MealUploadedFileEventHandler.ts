import { FileEventHandler } from '@application/contracts/FileEventHandler';
import { OnMealUploadedUseCase } from '@application/usecases/meals/OnMealUploadedUseCase';
import { MealsBucketGateway } from '@infra/gateways/MealsBucketGateway';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class MealUploadedFileEventHandler implements FileEventHandler {
  constructor(
    private readonly mealsBucketGateway: MealsBucketGateway,
    private readonly onMealUploadedUseCase: OnMealUploadedUseCase,
  ) {}

  async handle({ fileKey }) {
    const { accountId, mealId } = await this.mealsBucketGateway.getMetadata({
      fileKey,
    });

    await this.onMealUploadedUseCase.execute({ accountId, mealId });
  }
}
