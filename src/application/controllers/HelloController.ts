import { Controller } from '../contracts/Controller';
import { HelloSchema, helloSchema } from '../schemas/helloSchema';

import { Schema } from '../../kernel/decorators/Schema';

@Schema(helloSchema)
export class HelloController extends Controller {
  async handle(
    request: Controller.Request<HelloSchema>,
  ): Promise<Controller.Response> {
    return {
      statusCode: 200,
      body: {
        ...request.body,
      },
    };
  }
}
