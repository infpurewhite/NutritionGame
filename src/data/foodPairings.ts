/** Everyday pairings backed by well-established nutrition. */
export interface FoodPairing {
  partner: string;
  reason: string;
}

const PROTEIN_REASON = 'Los aminoácidos que escasean en uno los aporta el otro.';

const FOOD_PAIRINGS: Record<string, FoodPairing> = {
  quinua_real: { partner: 'Tarwi u otra legumbre', reason: PROTEIN_REASON },
  tarwi_chocho: { partner: 'Quinua, maíz o cañahua', reason: PROTEIN_REASON },
  tumbo_andino: {
    partner: 'Cañahua o quinua',
    reason: 'La vitamina C del tumbo ayuda a absorber el hierro del grano.',
  },
  camu_camu_boliviano: {
    partner: 'Cañahua o quinua',
    reason: 'La vitamina C del camu camu ayuda a absorber el hierro del grano.',
  },
  koa_silvestre: { partner: 'Sin combinación recomendada', reason: 'Es una planta de uso ritual.' },
};

const DEFAULT_PAIRING: FoodPairing = {
  partner: 'Una fruta con vitamina C, como el tumbo',
  reason: 'En la misma comida, la vitamina C ayuda a absorber el hierro vegetal.',
};

export const getFoodPairing = (ingredientId: string): FoodPairing =>
  FOOD_PAIRINGS[ingredientId] ?? DEFAULT_PAIRING;
