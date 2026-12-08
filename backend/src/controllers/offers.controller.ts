import type { Request, Response } from 'express';
import { UniqueConstraintError, ValidationError } from 'sequelize';
import { Offer } from '../models/index.ts';
import { generateSixDigitCode } from '../utils/generateCode.util.ts';

const MAX_CODE_ATTEMPTS = 10;
const OFFER_ATTRIBUTES = ['id', 'name', 'code', 'discountPercentage', 'isUsed'];

function isDuplicateCodeError(error: unknown): boolean {
  if (!(error instanceof UniqueConstraintError)) {
    return false;
  }
  const fields = error.fields ?? {};
  const keys = Array.isArray(fields) ? fields : Object.keys(fields);
  return keys.length === 0 || keys.some((key) => key.includes('code'));
}

function toResponse(offer: InstanceType<typeof Offer>) {
  return {
    id: offer.id,
    name: offer.name,
    code: offer.code,
    discountPercentage: offer.discountPercentage,
    isUsed: offer.isUsed,
  };
}

export class OfferController {
  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body;

      for (let attempt = 1; attempt <= MAX_CODE_ATTEMPTS; attempt++) {
        try {
          const offer = await Offer.create({
            name,
            discountPercentage,
            code: generateSixDigitCode(),
            isUsed: false,
          });
          return res.status(201).json(toResponse(offer));
        } catch (error) {
          if (!isDuplicateCodeError(error)) {
            throw error;
          }
        }
      }

      return res.status(409).json({ message: 'could not generate a unique offer code, try again' });
    } catch (error) {
      if (error instanceof ValidationError && !(error instanceof UniqueConstraintError)) {
        return res.status(400).json({
          errors: error.errors.map(({ path, message }) => ({ path, msg: message })),
        });
      }
      return res.status(500).json({ message: 'internal server error' });
    }
  }

  public async getAvailableOffers(_req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        attributes: OFFER_ATTRIBUTES,
        order: [['id', 'ASC']],
      });
      return res.status(200).json(offers.map(toResponse));
    } catch (error) {
      return res.status(500).json({ message: 'internal server error' });
    }
  }
}
