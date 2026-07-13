import { Content, createPartFromUri, GoogleGenAI, Part } from '@google/genai';
import z from 'zod';

import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

import { Meal } from '@application/entities/Meal';

import { getMealTextPrompt } from '../prompts/meals/getMealTextPrompt';
import { getMealImagePrompt } from '../prompts/meals/getMealImagePrompt';
import { fetchBinary } from '../utils/fetchBinary';
import { MealsBucketGateway } from '@infra/gateways/MealsBucketGateway';

const mealSchema = z.object({
  name: z.string().min(1),
  icon: z.string().min(1),
  foods: z.array(
    z.object({
      name: z.string().min(1),
      quantity: z.string().min(1),
      calories: z.number(),
      proteins: z.number(),
      carbohydrates: z.number(),
      fats: z.number(),
    }),
  ),
});

@Injectable()
export class MealsAiGateway {
  private client: GoogleGenAI;

  constructor(
    private readonly config: AppConfig,
    private readonly mealsBucketGateway: MealsBucketGateway,
  ) {
    this.client = new GoogleGenAI({
      apiKey: this.config.ai.gemini.apiKey,
      apiVersion: 'v1alpha',
    });
  }

  async process({
    meal,
  }: MealsAiGateway.ProcessMeal['Input']): Promise<
    MealsAiGateway.ProcessMeal['Output']
  > {
    const result = await this.callAI({
      meal,
      contents: [`Meal date: ${meal.createdAt}`],
    });

    if (!result) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error(`Couldn't process meal "${meal.id}"`);
    }

    const data = JSON.parse(result);
    const mealData = mealSchema.parse(data);

    return mealData;
  }

  private async callAI({ meal, contents }: MealsAiGateway.CallAI['Input']) {
    const mealFileUrl = this.mealsBucketGateway.getFileUrl({
      fileKey: meal.inputFileKey,
    });

    const [mealFile, mealFilename] = await this.uploadFile(mealFileUrl);

    const response = await this.client.models
      .generateContent({
        model: 'gemini-3.1-flash-lite',
        config: {
          systemInstruction: {
            text:
              meal.inputType === Meal.InputType.AUDIO
                ? getMealTextPrompt()
                : getMealImagePrompt(),
          },
          responseMimeType: 'application/json',
          responseJsonSchema: mealSchema.toJSONSchema(),
        },
        contents: [mealFile, ...(contents as any)],
      })
      .finally(async () => {
        await this.deleteFile(mealFilename);
      });

    return response.candidates?.[0].content?.parts?.[0]?.text;
  }

  private async uploadFile(
    fileUrl: string,
  ): Promise<[Part, string | undefined]> {
    const file = await this.client.files.upload({
      file: await fetchBinary(fileUrl),
    });

    if (file.error || !file.uri || !file.mimeType) {
      throw new Error(JSON.stringify(file, null, 2));
    }

    const filePart = createPartFromUri(file.uri, file.mimeType);

    return [filePart, file.name];
  }

  private async deleteFile(filename?: string) {
    if (filename) await this.client.files.delete({ name: filename });
  }
}

export namespace MealsAiGateway {
  export type ProcessMeal = {
    Input: {
      meal: Meal;
    };

    Output: z.infer<typeof mealSchema>;
  };

  export type CallAI = {
    Input: {
      meal: Meal;
      contents: Array<Content | Part | string>;
    };
  };
}
