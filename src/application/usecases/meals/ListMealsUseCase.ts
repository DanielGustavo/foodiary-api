import { Meal } from '@application/entities/Meal';
import { ListMealsByDayQuery } from '@application/queries/ListMealsByDayAndAccountQuery';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class ListMealsByDayUseCase {
  constructor(private readonly listMealsByDayQuery: ListMealsByDayQuery) {}

  async execute({
    date,
    accountId,
  }: ListMealsByDayUseCase.Input): Promise<ListMealsByDayUseCase.Output> {
    const { meals } = await this.listMealsByDayQuery.execute({
      date,
      accountId,
    });

    return {
      meals,
    };
  }
}

export namespace ListMealsByDayUseCase {
  export type Input = {
    accountId: string;
    date: Date;
  };

  export type Output = {
    meals: {
      id: string;
      name?: string;
      icon?: string;
      foods?: Meal.Food[];
      createdAt: Date;
    }[];
  };
}
