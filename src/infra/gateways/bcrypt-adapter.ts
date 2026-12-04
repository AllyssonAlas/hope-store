import bcrypt from 'bcrypt';

import type { HasherGenerator, HasherComparer } from '#/domain/contracts/gateways';

export class BcryptAdapter implements HasherGenerator, HasherComparer {
  constructor(private readonly salt: number) {}

  async generate({ plaintext }: HasherGenerator.Input): Promise<HasherGenerator.Output> {
    const cipherText = await bcrypt.hash(plaintext, this.salt);
    return { cipherText };
  }

  async compare({ plaintext, digest }: HasherComparer.Input): Promise<HasherComparer.Output> {
    const isValid = await bcrypt.compare(plaintext, digest);
    return { isValid };
  }
}
