import { Profile } from '@application/entities/Profile';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { ProfileRepository } from '@infra/database/dynamodb/repositories/ProfileRepository';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class UpdateProfileUsecase {
  constructor(private readonly profileRepository: ProfileRepository) {}

  async execute({
    accountId,
    profile: profileInfo,
  }: UpdateProfileUsecase.Input): Promise<UpdateProfileUsecase.Output> {
    const profile = await this.profileRepository.findById(accountId);

    if (!profile) {
      throw new ResourceNotFound('Profile not found.');
    }

    profile.name = profileInfo.name;
    profile.gender = profileInfo.gender;
    profile.birthDate = profileInfo.birthDate;
    profile.height = profileInfo.height;
    profile.weight = profileInfo.weight;

    await this.profileRepository.save(profile);
  }
}

export namespace UpdateProfileUsecase {
  export type Input = {
    accountId: string;
    profile: {
      name: string;
      gender: Profile.Gender;
      birthDate: Date;
      height: number;
      weight: number;
    };
  };

  export type Output = void;
}
